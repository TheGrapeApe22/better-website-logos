# better-website-logos
Do you wince every time you see the new Google Docs logo? Do you wish you could just go back to the old, beautiful one, or better yet, replace it with something *absolutely superior*?

![](assets/readme/ugly.png)

Today just might be your lucky day.

![](assets/readme/beautiful.png)

## actual description
Replaces tab icons and top-left logos for a collection of sites with *superior* ones.

Works on any browser with a userscript manager. Showcase with [Violentmonkey](https://violentmonkey.github.io):

![](assets/readme/showcase.png)

* `scripts.zip` is provided for easy imports.
* To customize the images, change the image url variables at the top of any file, e.g. `ICON = https://your-image-url`.
    * My chosen icons are resources from [Mindustry](https://mindustry-unofficial.fandom.com/wiki/Erekir) + cheese emoji
    * If the original image was a base64 string, you'll likely also have to convert your new image to a base64 string prevent the browser from blocking it. I used [base64-image.de](https://www.base64-image.de/) for this.