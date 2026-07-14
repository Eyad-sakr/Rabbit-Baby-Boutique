# Craft Gradient Background - Additions Only

## Instructions
Add ONLY the following code to your existing website. Do not modify any existing HTML or CSS.

---

## 1. ADD TO HTML `<head>` SECTION

**Location:** After your existing `<link>` tags, before `</head>`

**Add this script tag:**
```html
<script src="https://craft-gradients.artcreativecode.com/embedded.js" defer></script>
```

**Add this style block:**
```html
<style>
    /* Craft Gradient Background - Full Page Fixed Background */
    .gradient-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 1;
        overflow: hidden;
        pointer-events: none;
    }

    .gradient-background [data-craft-gradient] {
        width: 100%;
        height: 100%;
    }

    /* Dark Overlay for Readability */
    .gradient-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.4);
        z-index: 2;
        pointer-events: none;
    }

    /* Ensure body content appears above gradient */
    body {
        position: relative;
        z-index: 3;
    }

    /* Performance: GPU acceleration */
    .gradient-background,
    .gradient-overlay {
        transform: translateZ(0);
        will-change: transform;
    }
</style>
```

---

## 2. ADD TO HTML `<body>` SECTION

**Location:** Right after `<body>` tag, BEFORE your existing header

**Add these two divs:**
```html
<!-- Craft Gradient Background -->
<div class="gradient-background">
    <div data-craft-gradient="G4ZgdAhgzgIgjADzAO1geTAJwjATLsAdwDMYArInAVyNgGswBzHAFyajhgEswATOLjBh8QgilAgsYATTAsApgFsADvADqTCIpgMAxgHtkMsLoAKANgAsABmu6AHABpbL644CsxdxC-PX1oA"></div>
</div>

<!-- Dark Overlay -->
<div class="gradient-overlay"></div>
```

---

## Summary

**Total additions:**
- 1 script tag in `<head>`
- 1 `<style>` block in `<head>` (gradient CSS)
- 2 divs at the start of `<body>` (gradient container + overlay)

**No modifications to:**
- Existing HTML structure
- Existing CSS file
- Existing class names
- Existing styles

The gradient will appear behind all your content automatically.
