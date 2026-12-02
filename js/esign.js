/**
 * @file
 * Attaches Signature Pad to each e-sign box.
 */

(function ($) {
  'use strict';

  Backdrop.behaviors.esign = {
    attach: function (context) {
      $(context).find('.esign_container').once('esign').each(function () {
        Backdrop.esign.activate($(this));
      });
    }
  };

  Backdrop.esign = Backdrop.esign || {};

  /**
   * Sets up one signature box: the pad, storage, restore, clear and resize.
   *
   * The signature is written to the hidden field after every stroke, so the
   * hidden field is always what gets submitted. The signing time is set by
   * the server, not here.
   */
  Backdrop.esign.activate = function ($container) {
    var settings = JSON.parse($container.attr('data-settings'));
    var $storage = $container.find('.signature-storage');
    var $panel = $container.find('.esign_panel');
    var canvas = $container.find('canvas')[0];
    var format = settings.toDataURL || 'image/png';
    var signaturePad = new SignaturePad(canvas, settings);
    var lastWidth = 0;

    // Matches the canvas's pixel size to its displayed size, then redraws.
    // redraw() keeps a restored image as the background and replays the
    // strokes drawn since, so resizing does not lose the signature.
    function resizeCanvas() {
      var width = canvas.offsetWidth;
      if (!width || width === lastWidth) {
        return;
      }
      lastWidth = width;
      var ratio = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = width * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      canvas.getContext('2d').scale(ratio, ratio);
      signaturePad.redraw();
    }

    resizeCanvas();

    // Restore a stored signature (editing, or a multi-page webform).
    var saved = $storage.val();
    if (saved) {
      signaturePad.fromDataURL(saved).catch(function (e) {
        window.console && console.warn('E-Sign: could not restore the signature.', e);
      });
    }

    signaturePad.addEventListener('endStroke', function () {
      // SVG is built from the strokes, so ask for a restored image to be
      // embedded too; PNG and JPEG are read from the canvas, which has it.
      var options = format === 'image/svg+xml' ? {includeDataUrl: true} : undefined;
      $storage.val(signaturePad.toDataURL(format, options));
    });

    $panel.find('.clear-container').remove();
    var $clear = $('<a href="#" class="clear"></a>').text(Backdrop.t('Clear Signature'));
    $('<div class="clear-container"><br /></div>').append($clear).appendTo($panel);
    $clear.on('click', function (e) {
      e.preventDefault();
      signaturePad.clear();
      $storage.val('');
    });

    $(window).on('resize orientationchange', resizeCanvas);
  };

})(jQuery);
