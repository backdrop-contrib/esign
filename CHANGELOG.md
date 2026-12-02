# Changelog

## 1.x-1.18.0 (unreleased)

### Changed
- Signature Pad updated from 4.1.7 to 5.1.8 and included in the module; no longer loaded from the jsDelivr CDN.
- Scripts attached to the form element as a library, so they load again when a cached form is rebuilt.
- README: maintainer details and issue queue link.
- Signing time is set by the server, not the browser, and kept when an edit leaves the signature unchanged.
- Signature, signer and date are output by a theme function, `theme_esign_signature()`; the image alt text is "Signature of <name>".
- Plain-text webform e-mails show a text summary instead of HTML.
- Webform Validation is optional for the webform submodule.
- Widget settings use number inputs (the D7 `element_validate_number()` is a no-op in Backdrop).
- Scripts attach once per box with `.once()`; resizing or rotating keeps the signature.
- `version` lines removed from the .info files (added by packaging).

### Fixed
- Signatures are validated: only base64 PNG, JPEG or SVG data URLs up to 2 MB are accepted, so a crafted post cannot store an external image URL or an oversized value.
- Stored signatures that are not image data URLs are not output.
- SVG signatures keep a restored signature when strokes are added.
- PHP warnings for widget instances whose settings were never saved, and for a missing description or signature.
- Invalid signatures are also dropped when an entity is saved in code (imports, scripts), with a log warning.
- `&` in a field label or webform component name no longer shows as `&amp;`.
- Element descriptions are filtered with `filter_xss_admin()`.
- Webform: Previous Page no longer blocked by a required, unsigned signature on the current page.
- Webform: signatures are cleaned when each page is stored (Previous included) and on save, so a crafted post cannot store an invalid one.
- Webform: an optional signature left blank no longer tries to store NULL in a NOT NULL column.

### Added
- README: Security section.

## 1.x-1.17.3 (2025-11-17)

### Fixed
- Webform: no PHP warnings when a stored submission has no signer name or title (#8, Jason Flatt).

## 1.x-1.17.1 (2025-05-02)

### Fixed
- Signature pad now works on multi-page webforms: a signature is restored from its hidden field when the page is rebuilt.

## 1.x-1.17.0 (2025-05-02)

### Changed
- Updated for Signature Pad 4.1.7 (loaded from the jsDelivr CDN).
- Both modules listed under the "E-Signature" package.

## 1.x-1.16.0 (2025-04-30)

First Backdrop release, ported from Drupal 7.x-1.15.

### Added
- E-Signature field type with widget, formatter and settings (pen, dot size, line widths, colours, file format, hide name/title).
- `esign_signature` Form API element, configured with `#esign_options`.
- E-Sign Field for Webform submodule: webform component with CSV export and a webform_validation "signed" rule.
