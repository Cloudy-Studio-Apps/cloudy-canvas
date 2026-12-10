# Changelog

What changes in each version of Cloudy Canvas. The Spanish translation is in
[CHANGELOG.es.md](CHANGELOG.es.md).

## Unreleased

### New

- Cloudy Canvas now runs in the browser too: boards and designs are kept in the browser, with
  autosave and recent files, and you can open a file from your computer or download a copy of any
  of them.

### Improved

- When you connect Claude Code or Gemini CLI by copying the terminal command, you can now choose
  to add Cloudy Canvas globally, so it works in every folder you open the agent in, or only in the
  current folder. Global is now the default.

## 0.10.1 - 2026-12-10

### Fixed

- Boards and designs that opened blank and didn't show anything you added now repair themselves
  when they open: an item saved without a size or position no longer breaks the whole file, and
  the items it had hidden reappear in rows below the rest of your work.

## 0.10.0 - 2026-11-16

### New

- Pick between an agent's options without leaving the app: when you ask an agent for variants,
  they appear side by side with a bar to flip through them and keep one or all of them, and the
  agent continues with your choice. You can add a note for it, such as what to change in the one
  you kept.
- Split a page into its own file: right-click a page in the Pages list, or open its menu, and
  choose Split into new file. The page moves to a new design file with the variables, styles,
  design system, pictures, data, brochures and prototype flows it needs, and in a project the new
  file is saved next to the current one.

### Improved

- Agents that reach the app through scripts now show as one agent instead of a new one for every
  script they run, and an agent appears only once it starts working, so the list of agents stays
  short and the window stays responsive.
- Claude Code and Claude Desktop can be connected in one click: when either is installed, its page
  in Connect an agent has an Add button that writes the setup into its settings for you, instead
  of you pasting it by hand.
- Hold Shift while dragging to keep the move straight: the selection moves only horizontally or
  only vertically, along whichever way you drag further.
- Autosave no longer interrupts you: it waits until you pause instead of saving in the middle of
  a drag, a zoom or typing, and large files, which take longer to save, wait for a longer pause.
- Edits on large designs respond faster: renaming or changing a layer does less work behind the
  scenes, especially in designs with brochures.
- Leaving the Catalog mode no longer freezes the window on large brochures: the print checks run
  about eight times faster.
- Large designs open faster, zoom more smoothly and switch to the Catalog mode faster: what's on
  screen is drawn first, text is sharpened only where you can see it, page thumbnails are drawn as
  their rows scroll into view, with a soft pulse until they're ready, and the brochure's pages are
  worked out once for the whole window instead of once for each panel that shows them.
- Going back to a large page, from another page or from the Design system mode, no longer freezes
  the window: what's on screen fades in first, the rest follows, and a thin bar along the top of
  the canvas shows the page loading.
- Switching modes shows the new mode at once: its panels appear a moment later, with a placeholder
  while they load, instead of the whole window waiting for them.
- Exports no longer add a margin around what you export, so the file matches the selection exactly,
  the same as exports made by an agent. The Export window has a Margin field for when you want one,
  and a preview of the first element shows how the file will look before you save it.

### Fixed

- The Windows installer now shows the Cloudy Canvas icon instead of a generic installer icon.

## 0.9.0 - 2026-11-09

### New

- Tabs on desktop: open several files at once as tabs in the window's title bar, with Home as the
  first tab and the app's main menu at its left. Switch with next and previous tab shortcuts or go
  to tab 1 to 9, close a tab, or reopen one you closed by mistake. Closing a tab with unsaved
  changes asks first.
- Tabs stay light: only the tab on screen uses drawing resources, background tabs keep their undo
  history and the ones you haven't used for a while sleep and reload when you click them. Your tabs
  come back after a restart and each one loads only when you open it. A live session keeps running
  in a background tab, a hosted file keeps saving your guests' edits, and people asking to join
  are shown whichever tab you're on, with the file's name.
- Agents (AI assistants connected to the app) now work in their own tab in the background without
  moving your view. They can list, open, create and switch files by name, and when they create a
  file they suggest a matching project before saving it there.
- Boards and designs can now hold 3D models: drop or insert FBX, OBJ or glTF files, turn a model
  to any angle right on the canvas, and assign textures to it. When you no longer need to turn it,
  convert it to a picture to keep the file light.
- Add an existing file to a project: right-click a file on Home (or use its ⋯ menu) and choose Add
  to project…, or use Add existing file… in a project's New menu. Pick the project and the folder,
  and the file moves there and starts using the project's libraries. Its colors, variables, styles
  and pictures that are new to the project are added to a library, and for each one with the same
  name as the project's you choose to use the project's or keep both. Home now shows the project
  and folder each file belongs to.
- A design's variables and styles show where they come from: each project library the file uses,
  then the file's own, in the panel, the Variables window and the pickers. Choose which of the project's
  libraries the file uses from the Libraries button in the Variables section (turning one off
  keeps your layers looking the same), move your own variables, collections and styles to a
  library with a right-click so every file of the project gets them, and jump to the file's
  folder from the project name above the file's name.
- Libraries in the project home: the Libraries tab shows each library with its colors, type sample
  and the files that use it, and a library's page lists its colors, text styles, images, SVGs and
  effects. Create a library empty, from a file's styles, from a copy of another library or from a
  tokens file, add images and SVGs, import styles from a file, rename or delete it (it waits in the
  trash), and choose whether new files take it. Content shows one kind across all libraries, the
  project's cover and the Projects page use the first library's colors, and Edit in a file opens
  your latest design that uses the library (or a new one) to change its colors and styles.
- Files in a project share its libraries: every design you make in a project uses the project's
  colors, variables and styles, every board its colors, and editing a library color in one file updates every
  other file that uses it, open or not. A file keeps a copy, so it still looks right when sent
  alone; if its project moved, the app asks you to locate it, and library items can't be edited
  until you do.
- A new project starts with a library named Brand system, which you can fill when you create the
  project: with the variables and styles of a design or a board, or with a tokens file. Start
  empty if you prefer to build it later.
- Deleted files go to the project's trash: use Move to trash on a file or folder, or press Delete on
  it, and it waits in the project's Trash tab, with where it was and when it was deleted, until you
  restore it or empty the trash. The project shows how much the trash holds, and nothing is deleted
  until you say so.
- Settings shows how much space projects and their trash use: a new Projects & storage page chooses
  where new projects go, shows each project's size and what is in its trash, and can empty one
  project's trash or all of them.
- Project home: open a project to browse and organize its files in folders. A cover, the project's
  icon and name sit on top, with its files, libraries and last edit. Make designs and boards in the
  folder you are in, create folders and color them, and drag files and folders onto other folders
  (or use Move to…) to organize them; files you moved still show up in Recent files on Home. The
  Files tab lists the newest files, searches the current folder and below, sorts them, and shows a
  grid or a list. Rename the project, choose its icon and color, change the cover or export the whole
  project as a .zip from the project's menu.
- Projects: group a client's boards and designs in one folder on your computer. The new Projects
  page, opened from Home, lists your projects with their color, size and when you last opened them;
  create one from Home or from that page, in a new folder or in one that already holds your files,
  open an existing one from its folder or its project file,
  pin the ones you use most, and find a project again if its folder moved. Double-clicking a project
  file opens it.
- The new Prototype mode links the layers of your screens together: choose a layer and the screen
  it opens, or drag from a layer onto a screen to link them, and arrows on the canvas show every
  link. Flows start at a screen and are set up for a device, such as a phone, a tablet, a desktop
  app or a website, so one file can hold an app's flows and a website's side by side. Play a flow
  to try it in its device, a phone, a tablet, a desktop window or a browser: clicks and taps follow
  the links with their animations, overlays open over the screen, and a missed click shows where
  the links are.
- The database schema now exports as Java too: plain classes with a field per column and the
  related objects and lists, or JPA entities for Spring Boot 4 with only the annotations Spring
  doesn't already assume. Both are written to copy from, without packages or imports.
- Selecting a frame, a group, a vector or several layers now shows a Selection colors section in
  the properties panel with every color used inside them. Change a color there and it updates
  everywhere it's used at once, or select the layers that use it, without opening each layer.
- Each closed area of a vector can now have its own fill: in vector edit mode, click
  inside an area to select it and change its fill in the Fills section. An area's fill can use a
  color style or variables, show data, and edit its gradient on the canvas, and its colors appear
  in the page's colors and the color wizard. Imported .fig files keep the colors of multi-colored vectors
  such as logos and icons, as one editable vector.
- SVG files pasted or dropped into a design now become one editable vector: each
  shape of the file is an area with its own color, gradient or outline, instead of a flat picture.
  Converting a sticker to vectors works the same way, giving one vector you can recolor area by
  area.
- Designs can now hold data sources, such as a CSV or JSON file or a web API: the new Data tab lists
  them with their rows, and Update reads them again whenever you choose. API keys stay on this
  device and are never saved in the file, and a key is only sent to the site it was typed for. A
  file's location stays on this device too, so on another computer you pick the file once there.
- Pictures named in a data source, as image links, embedded images or file names in a folder you
  choose, are saved in the design when you update it, so they keep showing offline and on other
  computers. The Data tab shows the download's progress and how many pictures couldn't be saved.
- Texts, images and colors can now show data from a source: write a field's name in braces, such as
  {products[0].name}, or bind a layer's image, color, size or opacity in the new Data section of
  the properties panel. Numbers, prices and dates are written in your language, a layer can show
  only when a field meets a condition, and a layer can hide while its value is empty.
- Select a card inside a frame and choose Repeat this layer to show it once for each row of a list,
  such as one card per product, lined up by the frame and filtered, sorted and capped as you choose
  in the new Repeat section. The copies follow the card you design and update with the data, and
  any copy can be detached to edit it on its own.
- The Data tab now points out data that doesn't fit: fields a layer reads that no longer exist,
  texts too long for their box, pictures that couldn't be saved, sources that failed or were never
  updated, and lists that would make too many or stacked copies. Each source shows its count, and
  Select takes you to the layer.
- A web link's connection is now edited in a Connection dialog that says in plain words what will
  be sent. The options at the end of the link become rows, signing in takes an API key, a token or
  a username and password without writing headers by hand, common headers are offered with what
  each is for, and a POST can send a form, JSON built from rows or written by hand, or text. Try it
  shows the rows the link gives before you save.
- Data that holds its rows inside an object, such as an API's products list, now shows where the
  rows come from and lets you pick another list. Fields inside groups, such as a product's
  dimensions, are shown as a tree with an icon for each kind, and a list in each row, such as its
  tags or images, can show all its items, only the first or how many there are.
- Page items can now point to another page: add a Page reference, pick the section or page it points
  to, and it keeps showing the right number as pages move, such as "see page 12". Double-clicking a
  page item now edits its wording, such as "Page {page} of {pages}", instead of the number it
  shows.
- Brochure sections can now repeat for each row of your data: design a product's pages once (a cover,
  a description, a gallery that grows with its photos) and the brochure makes them for every
  product. Repeats nest, so categories can hold their products. While you design only the first few
  copies are made, but page numbers and the table of contents already count them all, and the
  export makes every page; it asks whether to update the data first.
- Exported brochures now open with bookmarks in the PDF reader's sidebar that follow your sections,
  and every line of the table of contents and every page reference takes you to its page. Print
  files in CMYK keep the bookmarks.
- Data sources can now read Excel files and APIs that return their rows in pages, and an optional step can pick and rename fields before they're used. Plugins can add their own kinds of source.
- The Assets tab now lists your pictures: the ones in each project library the file uses and the ones that belong only to this file, in collapsible groups. Search them, filter by images, SVG or icons, switch between a grid and a list, upload more from the plus button, and drag any picture onto the canvas or double-click it to place it. A picture from a library travels with the file, so the file still works on its own.
- A board's colors panel shows where each color comes from, like the design: a section for each
  project library the board uses, then "Board colors". Library colors can be edited from the board
  and the change reaches every file of the project; choose which libraries the board uses from the
  Libraries button in the panel, and move your own colors or collections to a library with a
  right-click.

### Improved

- Text on boards now has its own options: pick a size from the presets or type an exact one, make
  it bold or italic, align its lines and choose its color, including a board color. New text uses
  what you picked, and selecting text lets you change it the same way. Drag a text's handles to give
  it a fixed width: its lines wrap to fit and its height follows them, and Auto width makes it grow
  with its text again.
- Frames now work as in other design tools: dragging on the background of a frame that holds
  layers draws a selection box to pick the layers inside, and the frame itself is selected by its
  name. Dragging inside a selected frame moves it, even when you press on a layer in it, and a
  click without dragging still selects that layer. Enter selects the layers inside what's
  selected and Shift+Enter selects the layer that holds it, so you can move between levels without
  the Layers panel.

- The database schema and ER diagram text editors now show their errors, warnings and suggestions
  in Spanish when the app is in Spanish. The language keywords you write, such as Table, Entity or
  Relation, stay the same in every language.
- Importing a .fig or .jam file now shows its progress and the list of what couldn't be brought
  over as it was in Spanish when the app is in Spanish.
- Agent tools have new, organized names that group them by feature, so an assistant finds what it
  needs more easily, and tools that boards and designs share are now one. Assistants that support it
  only see the tools of the file they are working on. If you saved permission lists for agent
  tools, allow the new names.

### Fixed

- Pictures no longer vanish while they're still on screen when you zoom in or move the view
  sideways: right after a file opened, a picture was only drawn while its top-left corner was in
  view.

- Pictures and 3D models inside a frame with Clip content no longer show past the frame's edges
  when their picture finishes loading after the frame, as happened right after editing a model in 3D.

- Exporting a page that isn't the one on screen, including exports made by an AI agent, now keeps
  its layers in the right order and draws its masks and effects as the canvas shows them.

## 0.8.0 - 2026-11-04

### New

- On touch screens, pinch with two fingers to zoom the canvas and drag with two fingers to move it,
  with any tool selected.
- Brochures can have masters: a header and footer designed once, with a frame for left pages and
  one for right pages, and repeated on every page that uses it. Text on a master can show the page
  number, the page count, the brochure's title, the section and the date, and each page picks its
  master or none. In the Design mode, master layers are locked and marked so every page stays the
  same, and Detach makes one editable on a single page. Duplicating a brochure keeps its masters.
- Brochures can be split into sections and subsections, as many levels deep as you need. In the
  Catalog mode's pages list each section is a folder over its pages: fold it away, drag it to move
  the whole section, drop pages on it, and right-click it to add a page or a subsection, move it a
  level in or out, rename or remove it. Numbering can restart or switch to roman numerals at a
  section, with covers counted, hidden or left out.
- A header can show the section's name alone or with the sections it's in, such as "Tunnels ›
  Shotcrete".
- A list of ready-made page items (page number, "Page 3 of 24", title, section, date and table of
  contents) can be clicked or dragged onto a master or a page, already placed in its margin.
- The table of contents item lists the brochure's sections, with subsections indented, or its
  pages, with their page numbers, and updates when pages move. The checks warn when it runs past
  its page's bottom margin.
- Each brochure has its own language, so one design can hold a Spanish and a French version of
  the same catalog. Dates, page items and the PDF follow it, and changing it rewrites the headers
  and footers already placed, unless you edited their text. Every brochure on a page keeps its own
  headers and footers.
- In the Catalog mode, the pages list has a menu to add a blank page or a new section: from the
  "+" button, by right-clicking the list, or by right-clicking a page to add them right after it.

### Improved

- In the Catalog mode, Delete is now labelled "Take out of the brochure", as it keeps the frame on
  the canvas. The new "Delete page and frame" (Shift+Delete) removes the frame from the design too,
  in one undo step, unless another brochure on the page still prints it.
- In a brochure's page list, Ctrl (⌘ on a Mac) + click and Shift + click select several pages,
  which you can then drag together, and Alt+↑/↓ moves the selected pages one place up or down.
- In the design editor, the people and agents working on the file now show as a column of avatars
  in the left rail, above the Agents button, so the top of the properties panel stays tidy however
  many join.

### Fixed

- Fast pen strokes no longer fill in as solid black shapes at sharp turns, and they follow your hand
  more closely.
- In a brochure's page list, pages can now be dropped on a blank page to take its place, on a
  spread's heading to start that spread (or on "Back cover" to make it the back cover), and below
  the last page to move it to the end. Dropping the back cover on the blank page added before it
  makes it a normal last page, without a back cover. Before, dropping a page there did nothing.

## 0.7.0 - 2026-11-01

### New

- ER diagrams have new menus built around pictures. Instead of dropdowns and codes like (0,n), you
  pick how many with dots, see each option as it's drawn, and watch what it does to the tables: click
  a row and a line shows the key your relation adds, and where it goes. Click any shape named in a
  menu to select it, and use the back button to return.
- Animated GIFs now play on boards and designs, including in image fills, crops and tiles, and in
  boards exported as HTML. Add them by dropping the file or choosing it from the image picker, as a
  GIF pasted from another app arrives as a still picture. They pause while off screen, and you can
  turn them off in Settings › Appearance.
- Export boards and designs as SVG, for the selection or the whole page. Shapes stay vector, so they
  are sharp at any size and can be edited in other design tools, and you choose whether text becomes
  outlines that look the same everywhere or stays editable.
- Export images as WebP, which keeps transparency and gives smaller files than PNG, on boards and
  designs and in a layer's export rows.
- PDF exports now stay sharp at any zoom and in print, with text you can search and copy. A new set
  of options lets you keep the old picture-style PDF, turn text into outlines, and choose image
  quality, resolution, paper size, orientation and margins.
- Save export settings on layers in Design: add rows with a size, a name suffix and a file type, then
  export them all with one click into a folder or a ZIP. They stay in the file, so you can make the
  same files again after any change.
- Frame selection in Design: Ctrl+Alt+G, or the option next to Group selection, wraps the selected
  layers in a new frame around them, without changing how they look.
- Export a PDF with one page per section on a board, or per top-level frame in a design, so large
  files stay readable. Anything outside them goes on a last page.
- Choose whether a frame's fill appears in exports: turn off Show in exports under Fills and the
  frame keeps its fill on the canvas, while exported files leave it out.
- Put your diagrams in Markdown files: export an ER diagram or a database schema as a Mermaid block
  and paste it into a README, wiki or note. ER diagrams keep their entities, relations and attributes,
  and GitHub, GitLab, Notion and Obsidian draw them for you. Find it in the ER mode's toolbar and in
  Export code.
- Choose what to export from a design's variables: a new dialog, in the Variables window and in
  Design system, lets you pick the format, tick the collections, groups or styles to include, preview
  the file, then copy or save it. Anything the ticked variables depend on comes along, so the file
  keeps working.
- Copy as SVG: copy your selection on a board or in a design as SVG code, from the right-click menu,
  and paste it straight into your code or into other design tools.
- Export all in Design: from the main menu, export every frame of a page or the whole file into a
  folder or a ZIP. Layers with their own export settings use them, and the rest use the default you
  choose. With all pages, each page gets its own folder.
- Brochures are now ready to trim: PDFs include bleed and crop marks, with the page boxes print shops
  expect, and layers placed past the page edge run into the bleed. Set the bleed or turn the marks off
  in the Print section of the Catalog panel.
- Export brochures in true CMYK: load your print shop's .icc profile in the Print section, and text,
  shapes, gradients and pictures are converted with it, while pure black text prints on black ink
  alone. The profile stays in the file, so the same brochure can be exported again at any time.
- CMYK brochures now export as PDF/X for print shops: PDF/X-4 from the Sharp PDF type, and PDF/X-1a
  from Image, each with the print profile inside. The checks warn when a CMYK brochure has no profile
  and when a layer stops exactly at the page edge, and Show margins also draws the bleed.

### Improved

- The app now shows a splash screen with the foca watona while it starts, instead of an empty
  window.
- The app starts much faster: Home opens first, and boards and designs load behind it, so they are
  ready by the time you open one. If you use plugins, they still load before Home appears.
- An agent's cursor and selection now fade away a few seconds after it stops working, so they don't
  get in the way of what you're doing. They come back as soon as it starts again.
- PDFs of brochures and design systems are now sharp at any zoom, with text you can search and copy.
  Brochures have a PDF type setting for print shops that ask for flat image pages.
- Opening a design that uses a font this computer doesn't have now tells you which fonts are
  missing, so text that shifts doesn't come as a surprise.

### Fixed

- In ER diagrams, a hierarchy's lines to its children now start at the tip of the triangle, so they no
  longer cut across it, and the exclusive arc grows to cover every line as you move the children.
- Copy as PNG now copies exactly what you selected, without an empty margin around it.
- Frame titles no longer appear in exported images, PDFs, SVGs or copies.
- In Design system, clicking an empty part of the canvas now clears the section from the side panel
  and brings back the overview, with the export buttons.
- Text in sharp PDFs can now always be searched and copied. Lines with characters such as €, curly
  quotes, Greek, Cyrillic, Japanese or emoji used to be left out.
- Keyboard shortcuts now work on keyboards where a key needs AltGr or Option, such as the layer
  order shortcuts [ and ] on Spanish keyboards on Windows and macOS. Unlock All also works on macOS.
- On Windows, F5, Ctrl+R and the right-click Refresh no longer reload the app and lose unsaved
  changes, and print or find shortcuts no longer open browser windows.
- Files dropped on the canvas now land where you drop them on Retina Macs and high-resolution Linux
  screens.
- On macOS, Cmd+Q now asks about unsaved changes and finishes saving before the app quits.
- Pinching on a Mac trackpad now zooms the canvas at the pointer.
- Reordering pages, brochure pages and style guide categories by dragging now works on Windows and
  macOS, and long lists scroll while you drag.
- Reordering effects and moving variable modes between groups by dragging now works on Windows and
  macOS.
- Dropping a picture on the color wizard now works in the desktop app.
- The canvas stays sharp when you move the window to a screen with different scaling.
- Saving no longer fails when antivirus or a sync app such as OneDrive briefly holds the file.
- On Ubuntu and Debian, board and design files are now recognized and open in Cloudy Canvas with a
  double click. Macs set to Spanish now open the app in Spanish.
- Exporting layers named like Windows system files, such as CON, no longer fails, and the macOS font
  picker no longer lists hidden system fonts.
- The canvas now comes back by itself after the graphics driver resets, for example after waking
  from sleep.

## 0.6.0 - 2026-10-29

### New

- Export a board as HTML and send it to anyone: it's a single file that opens in their browser with
  nothing to install. They can move around and zoom in as sharply as in the app and open the code of
  each table or ER diagram, but they can't change anything.
- Export your database schema as code for Laravel, Angular, NestJS (Prisma or TypeORM), MySQL,
  PostgreSQL or MongoDB, choosing the version you use. You get the models, migrations, entities or
  scripts written the way that framework expects: one table as its model, or the whole schema as a
  folder ready to drop into your project.

### Fixed

- The About window no longer shows its text over the seals video: the video sits on its own at the
  top, with the version, license and credits below it.

## 0.5.0 - 2026-10-27

### New

- Cloudy Canvas is now available in Spanish. The language follows your system, or you can choose
  it in Settings > Language and restart right away to apply it. New boards, designs and layers are
  named in the language of whoever creates them.
- A redesigned Home: pick up your last file from the Continue card, create a board, a design or a
  catalog in one click, and browse recent files in a grid or a list, filtered by kind and searchable
  by name, title or description.
- Start from a ready-made template on Home: ER diagram, database schema, retrospective, mobile app,
  desktop landing page or A4 brochure.
- If something goes wrong, the app now shows a clear error page with buttons to reload, go back
  Home or copy an error code to share when reporting the problem.
- See what changed in each version: a new version's changes are shown before you update, the app
  tells you once after it updates, and the full history is under Changelog in About and Settings.

### Improved

- Themes in Settings > Appearance are grouped by family, with a Light/Dark switch on each card, so
  finding the variant you want is quicker.
- The welcome screen shown before you have any recent files now has an Open file button, so you
  can open a board, a design or a Figma file without knowing the shortcut or dragging it in.

### Fixed

- A plugin that can't be loaded, such as one whose linked folder was deleted, now shows the reason
  in Settings and can be removed from there.
