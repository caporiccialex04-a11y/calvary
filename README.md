# Calvary Baptist Church Website

Modern, mobile-responsive website for Calvary Baptist Church, Grand Cayman.

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Plan Your Visit | `plan-your-visit.html` |
| Give | `give.html` |
| You Can Be Saved | `salvation.html` |
| Our Story | `about/our-story.html` |
| What We Believe | `about/beliefs.html` |
| Our Pastor | `about/pastor.html` |
| Our School | `about/school.html` |
| Ministries | `ministries.html` |
| Missions | `missions.html` |
| Events | `events.html` |
| Vacation Bible School | `vbs.html` |
| Photo Gallery | `gallery.html` |
| Resources | `resources.html` |
| Contact | `contact.html` |

## Local Preview

Because this is a static site, open files through a local server (required for shared layout scripts):

```powershell
cd C:\Users\capor\calvary-baptist-cayman
python -m http.server 8080
```

Then visit `http://localhost:8080`

## Structure

```
assets/
  css/main.css      — Design system & styles
  js/layout.js      — Shared header, footer, navigation
  js/main.js        — Interactions (menu, accordions, animations)
```

## Deployment

Upload all files to your web host. Configure 301 redirects from old Wix URLs:

- `/you-can-be-saved` → `/salvation.html`
- `/our-belief` → `/about/beliefs.html`
- `/our-history` → `/about/our-story.html`
- `/our-paster` → `/about/pastor.html`
- `/ourschool` → `/about/school.html`
- `/missionaries` → `/missions.html`
- `/event-list` → `/events.html`
- `/vacation-bible-school` → `/vbs.html`
- `/pictures-from-our-events` → `/gallery.html`
- `/contact-us` → `/contact.html`

## Next Steps

- Replace placeholder gallery/hero images with real church photography
- Connect contact and VBS forms to a backend (Formspree, Netlify Forms, etc.)
- Add online giving portal link on the Give page
- Add church logo image to `assets/images/`
