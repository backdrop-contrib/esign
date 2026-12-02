# E-Sign Field — manual

E-Sign adds a signature box that people draw in with a mouse, finger or stylus. It can be used three ways:

1. as a **field** on content or any other fieldable entity;
2. as a **Webform component** (with the E-Sign Field for Webform submodule);
3. as a **Form API element** in your own module's forms.

Each signature is stored as an image (a data URL), together with the signer's name, the signer's title and the time of signing. The time is set by the server when the signature is saved, and is kept when a record is edited without changing the signature.

The drawing code is [Signature Pad](https://github.com/szimek/signature_pad) 5.1.8 (MIT licence), included in the module under `library/signature_pad`. Nothing needs downloading, and no third-party script is loaded.

## Signature field

1. Go to **Structure → Content types → (type) → Manage fields**.
2. Add a field of type **E-Signature**. The widget is also called **E-Signature**.
3. Under **Advanced Settings** on the field's settings form you can change:

| Setting | Default | What it does |
|---|---|---|
| Dot Size | 1 | Radius of a single dot (a tap rather than a stroke). |
| Minimum Width | 0.5 | Thinnest a line can be. |
| Maximum Width | 2.5 | Thickest a line can be. |
| Background Color | `rgba(0,0,0,0)` | Colour of the box. Transparent by default. |
| Pen Color | `rgba(0,0,0,1)` | Colour of the ink. |
| Velocity Filter Weight | 0.7 | How much the line width follows the drawing speed. |
| Hide Signer Name | off | Removes the Signer Name box under the signature. |
| Hide Signer Title | off | Removes the Signer Title box under the signature. |
| Signature File Format | PNG | PNG, JPEG or SVG. |

Colours use the `rgba(red,green,blue,alpha)` format.

When the field is required, the Signer Name and Signer Title boxes are required too.

**Display:** the **E-Signature Formatter** shows the signature image, then the signer's name, title and the date signed.

Below the box there's a **Clear Signature** link to start again.

## Webform component

Enable **E-Sign Field for Webform**. It needs Webform 4.x. Webform Validation is optional: it adds the rule below.

1. Edit the webform and add a component of type **E-Sign**.
2. The component's settings are:
   - **Default Signer Title**: fills in the Signer Title box (for example "Parent or guardian").
   - **Hide Signer Name** / **Hide Signer Title**.
   - **Required**: the form will not submit without a signature.

### Submissions

- The submission page shows the signature image, the name, the title and the date.
- The results table shows `Signed` or `Not Signed`, then the name, title and date.
- CSV downloads get four columns per component: *Status*, *Name*, *Title* and *Date*. An empty value is written as `[BLANK]`. The image itself is not exported.

### Webform Validation rule

With Webform Validation enabled, the submodule adds a **Signature Field Signed** validator under the webform's **Form validation** tab. It's useful where you want your own error message instead of making the component required.

Multi-page webforms work: the signature is kept when the visitor moves between pages.

## Form API element (developers)

```php
$form['signature'] = array(
  '#type' => 'esign_signature',
  '#title' => t('Sign here'),
  '#description' => t('Use your mouse or finger.'),
  '#required' => TRUE,
  '#hide_name' => FALSE,
  '#hide_title' => TRUE,
  '#esign_options' => array(
    'penColor' => 'rgba(0,0,128,1)',
    'maxWidth' => 3,
    'toDataURL' => 'image/svg+xml',
  ),
);
```

`#esign_options` takes the same keys as the field's advanced settings: `dotSize`, `minWidth`, `maxWidth`, `backgroundColor`, `penColor`, `velocityFilterWeight` and `toDataURL` (`''` for PNG, `image/jpeg` or `image/svg+xml`).

The element validates the signature (a base64 PNG, JPEG or SVG data URL of at most 2 MB) and sets the signing time. To keep the original time when editing, pass the stored value, including `created`, as `#default_value`.

The submitted value is an array:

```php
$value = $form_state['values']['signature'];
// $value['esignature']   data URL of the image, e.g. "data:image/png;base64,..."
// $value['signer_name']  absent when #hide_name is TRUE
// $value['signer_title'] absent when #hide_title is TRUE
// $value['created']      Unix timestamp of signing, set on the server; kept
//                        when the #default_value signature is unchanged
```

To show a stored signature, print the data URL in an `<img>` tag, escaped:

```php
print '<img src="' . check_plain($value['esignature']) . '" alt="' . check_plain(t('Signature')) . '">';
```

## Views

Signature fields are ordinary Field API fields, so you can add them to a View. The field's columns are `esignature`, `signer_name`, `signer_title` and `created`. The name, title and created columns are indexed for sorting and filtering.

## Uninstalling

Uninstalling E-Sign deletes **every E-Signature field and all the signatures in them**. Export anything you need first.

## Troubleshooting

- **No box appears:** check the field is set to display on the form, that your theme's CSS doesn't hide `canvas` elements, and look in the browser console for JavaScript errors.
- **"The signature could not be read"**: the submitted value was not a PNG, JPEG or SVG image, or was over 2 MB. Clear the box and sign again.
- **Plain-text webform e-mails** show `Signed`, the name, title and date; the image is only in HTML e-mails and on the submission page.
