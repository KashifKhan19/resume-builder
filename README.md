# Resume Builder

Fill in a form and get a plain one-column resume. There are two versions: a website that saves a PDF, and a phone app.

| Form | Result |
|---|---|
| <img src="docs/screenshots/web-form.png" width="380" alt="Web form"> | <img src="docs/screenshots/web-preview.png" width="380" alt="Resume preview"> |

## Website (`web`)

React 19. Each line you type under Experience or Projects becomes a bullet point. The PDF is made in the browser with html2pdf.js, so your details are not sent anywhere.

```bash
cd web
npm install --legacy-peer-deps
npm start
```

## Phone app (`mobile`)

React Native with Expo 52. The form is handled by Formik and checked with Yup before the resume opens.

<p>
<img src="docs/screenshots/mobile-errors.png" width="200" alt="Form with errors">
<img src="docs/screenshots/mobile-form.png" width="200" alt="Filled form">
<img src="docs/screenshots/mobile-resume.png" width="200" alt="Resume screen">
</p>

These were taken from the app running in a browser with `npx expo start --web`.

```bash
cd mobile
npm install --legacy-peer-deps
npx expo start
```

## Known limits

- The phone app shows the resume but cannot save it as a PDF yet.
- html2pdf.js saves the page as an image, so the text in the PDF cannot be selected and applicant tracking systems may not read it. My [SEO Tools Hub](https://github.com/KashifKhan19/seo-tools-hub) has a later resume builder that writes real text.
