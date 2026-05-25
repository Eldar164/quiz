// ================== questions.js ==================
const quizData = [
  {
    level: 1,
    question: "What does HTML stand for?",
    answers: [
      "Hyperlink and Text Markup Language",
      "HighText Machine Language",
      "HyperText Markup Language",
      "Hypertext Markdown Language"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "What is CSS used for?",
    answers: [
      "To handle server-side database operations",
      "To style and design the layout of a webpage",
      "To add dynamic behaviors and logical structures",
      "To manage network protocols"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which tag creates a first-level heading?",
    answers: [
      "<heading>",
      "<h6>",
      "<h1>",
      "<head>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which tag is used to create a hyperlink?",
    answers: [
      "<link>",
      "<a>",
      "<href>",
      "<hyperlink>"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which attribute specifies the URL of a link?",
    answers: [
      "src",
      "link",
      "href",
      "url"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which tag inserts an image?",
    answers: [
      "<picture>",
      "<image>",
      "<img>",
      "<src>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which attribute specifies the image path?",
    answers: [
      "src",
      "href",
      "alt",
      "path"
    ],
    correct: 0
  },
  {
    level: 1,
    question: "Which tag is used for a paragraph?",
    answers: [
      "<paragraph>",
      "<text>",
      "<p>",
      "<br>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "What does the <br> tag do?",
    answers: [
      "It makes text bold.",
      "It inserts a single line break.",
      "It creates a horizontal rule.",
      "It closes the current block."
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which tag creates an ordered list?",
    answers: [
      "<ul>",
      "<ol>",
      "<li>",
      "<list>"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which tag creates an unordered list?",
    answers: [
      "<ul>",
      "<ol>",
      "<li>",
      "<list>"
    ],
    correct: 0
  },
  {
    level: 1,
    question: "Which tag defines a list item?",
    answers: [
      "<list>",
      "<item>",
      "<li>",
      "<ul>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Systems",
      "Conceptual Style Sheets"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which tag connects an external CSS file?",
    answers: [
      "<style>",
      "<script>",
      "<link>",
      "<a>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which symbol is used for an ID selector in CSS?",
    answers: [
      "#",
      ".",
      "*",
      "$"
    ],
    correct: 0
  },
  {
    level: 1,
    question: "Which symbol is used for a class selector in CSS?",
    answers: [
      "#",
      ".",
      "!",
      ":"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which property changes the text color?",
    answers: [
      "text-color",
      "font-color",
      "color",
      "background-color"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which property changes the font size?",
    answers: [
      "size",
      "font-size",
      "text-size",
      "font-weight"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which property sets the background color?",
    answers: [
      "color",
      "bg-color",
      "background-color",
      "fill-color"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "How do you center text in CSS?",
    answers: [
      "align: center;",
      "text-align: middle;",
      "text-align: center;",
      "horizontal-align: center;"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which tag contains metadata of a webpage?",
    answers: [
      "<body>",
      "<html>",
      "<head>",
      "<title>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which tag displays the main content of a webpage?",
    answers: [
      "<head>",
      "<body>",
      "<html>",
      "<main-content>"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which tag defines the page title?",
    answers: [
      "<head>",
      "<h1>",
      "<title>",
      "<meta>"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "What is JavaScript?",
    answers: [
      "A text-formatting markup language for browsers.",
      "A styling language used to layout interfaces.",
      "A programming language used to create dynamic and interactive web content.",
      "A database management framework."
    ],
    correct: 2
  },
  {
    level: 1,
    question: "How do you declare a variable in JavaScript?",
    answers: [
      "variable myVar;",
      "let myVar;",
      "v myVar;",
      "set myVar;"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which method outputs a message to the console?",
    answers: [
      "console.print()",
      "print.log()",
      "console.log()",
      "window.log()"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which operator is used for comparison?",
    answers: [
      "=",
      "+=",
      "==",
      "&&"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which data type stores text?",
    answers: [
      "Number",
      "Boolean",
      "String",
      "Array"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      "<!--",
      "//",
      "/*",
      "#"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "How do you create a function in JavaScript?",
    answers: [
      "function myFunction() {}",
      "def myFunction() {}",
      "create myFunction() {}",
      "function:myFunction() {}"
    ],
    correct: 0
  },
  {
    level: 1,
    question: "How do you call a function?",
    answers: [
      "call myFunction;",
      "myFunction();",
      "myFunction[];",
      "execute(myFunction);"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which event occurs when the mouse is clicked?",
    answers: [
      "onmouseover",
      "onchange",
      "click",
      "submit"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "What is DOM?",
    answers: [
      "Data Object Mode",
      "Document Object Model",
      "Digital Output Management",
      "Distributed Object Media"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which method gets an element by ID?",
    answers: [
      "document.getElementsById()",
      "document.getId()",
      "document.getElementById()",
      "document.querySelector(#id)"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which property changes the content of an element?",
    answers: [
      "content",
      "text",
      "innerHTML",
      "value"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which method adds an item to an array?",
    answers: [
      "push()",
      "pop()",
      "shift()",
      "add()"
    ],
    correct: 0
  },
  {
    level: 1,
    question: "Which loop runs while a condition is true?",
    answers: [
      "for",
      "while",
      "foreach",
      "do-until"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which statement stops a loop?",
    answers: [
      "continue",
      "break",
      "exit",
      "return"
    ],
    correct: 1
  },
  {
    level: 1,
    question: "Which value represents logical truth?",
    answers: [
      "yes",
      "1",
      "true",
      "correct"
    ],
    correct: 2
  },
  {
    level: 1,
    question: "Which tag is used to create a table?",
    answers: [
      "<table>",
      "<tab>",
      "<grid>",
      "<tr>"
    ],
    correct: 0
  },
  {
    level: 2,
    question: "Which tag creates a table row?",
    answers: [
      "<td>",
      "<th>",
      "<tr>",
      "<row>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which tag creates a table cell?",
    answers: [
      "<td>",
      "<tr>",
      "<cell>",
      "<tc>"
    ],
    correct: 0
  },
  {
    level: 2,
    question: "What is responsive design?",
    answers: [
      "A script architecture providing high-speed server response times.",
      "A design practice ensuring web pages display correctly across multiple screen sizes and devices.",
      "A structure focused entirely on accessibility for screen readers.",
      "An automated form validation setup."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which tag is used to define a comment in HTML?",
    answers: [
      "// This is a comment",
      "/* This is a comment */",
      "<!-- This is a comment -->",
      "# This is a comment"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which attribute is used to specify the primary language of the webpage within the <html> tag?",
    answers: [
      "language",
      "lang",
      "meta-lang",
      "locale"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "What is the purpose of <meta charset=\"UTF-8\">?",
    answers: [
      "It connects the page to an external stylesheet.",
      "It optimizes the page for mobile screens.",
      "It specifies the character encoding for the HTML document.",
      "It defines the author of the website."
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which HTML5 semantic tag is best suited for wrapping the main navigation links of a website?",
    answers: [
      "<menu>",
      "<links>",
      "<nav>",
      "<section>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which HTML5 tag defines content that is tangentially related to the content around it, like a sidebar?",
    answers: [
      "<sidebar>",
      "<aside>",
      "<section>",
      "<related>"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which element represents the dominant, core content area of the document <body>?",
    answers: [
      "<content>",
      "<section>",
      "<main>",
      "<article>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "What is the difference between the <strong> tag and the <b> tag?",
    answers: [
      "<strong> makes text italic, <b> makes it bold.",
      "They have different visual weights in the browser by default.",
      "<strong> adds semantic importance/urgency, while <b> is purely for visual bolding.",
      "<b> is obsolete and no longer works in HTML5."
    ],
    correct: 2
  },
  {
    level: 2,
    question: "What is the difference between the <em> tag and the <i> tag?",
    answers: [
      "<em> indicates semantic emphasis, while <i> is used for stylistic italic text.",
      "<em> is block-level, while <i> is inline.",
      "<i> is used only for icons.",
      "They do exactly the same thing semantically and stylistically."
    ],
    correct: 0
  },
  {
    level: 2,
    question: "Which tag creates a horizontal line (thematic break) across the page?",
    answers: [
      "<line>",
      "<br>",
      "<hr>",
      "<border>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which element is used to embed another HTML document inside the current webpage?",
    answers: [
      "<embed>",
      "<object>",
      "<iframe>",
      "<frame>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which attribute of the <form> tag specifies where to send the form data when it is submitted?",
    answers: [
      "method",
      "action",
      "target",
      "href"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which <form> method attribute value appends the form data directly into the URL?",
    answers: [
      "GET",
      "POST",
      "SEND",
      "PUT"
    ],
    correct: 0
  },
  {
    level: 2,
    question: "Which input type hides the characters as the user types them?",
    answers: [
      "type=\"hidden\"",
      "type=\"secret\"",
      "type=\"password\"",
      "type=\"text\""
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which input type is used to allow a user to select exactly ONE option from a group of multiple choices?",
    answers: [
      "type=\"checkbox\"",
      "type=\"radio\"",
      "type=\"select\"",
      "type=\"one\""
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which HTML element allows users to enter multi-line text inputs (e.g., a comment section)?",
    answers: [
      "<input type=\"text\">",
      "<input type=\"textarea\">",
      "<textarea>",
      "<textbox>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which attribute binds a <label> element directly to an <input> element?",
    answers: [
      "id",
      "name",
      "for",
      "bind"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which HTML5 tag is used to embed a video file natively into a webpage?",
    answers: [
      "<media>",
      "<movie>",
      "<video>",
      "<source>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "What is the default behavior of inline elements regarding width and height?",
    answers: [
      "They take up the full width of their parent container.",
      "They start on a new line and respect custom width/height properties.",
      "They do not start on a new line and their width/height depends only on their content.",
      "They always stack vertically."
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which of the following is a classic block-level element?",
    answers: [
      "<span>",
      "<a>",
      "<div>",
      "<img>"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which of the following is a classic inline element?",
    answers: [
      "<span>",
      "<p>",
      "<h1>",
      "<section>"
    ],
    correct: 0
  },
  {
    level: 2,
    question: "Can an id attribute value be used on multiple elements on the same webpage?",
    answers: [
      "Yes, as many times as needed.",
      "No, an id must be completely unique within a webpage.",
      "Yes, but only if they are the same type of tag.",
      "No, unless it is targeted by JavaScript."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which attribute is used to provide a unique identifier for an element that can be targeted by a single CSS style or JS function?",
    answers: [
      "class",
      "id",
      "name",
      "tag"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Where is an internal stylesheet placed within an HTML document?",
    answers: [
      "In the <body> section using the <link> tag.",
      "In the <footer> section using the <style> tag.",
      "In the <head> section using the <style> tag.",
      "Outside the <html> tag at the very beginning."
    ],
    correct: 2
  },
  {
    level: 2,
    question: "How do you apply inline CSS to an HTML element?",
    answers: [
      "Using the <css> attribute.",
      "Using the style attribute inside the HTML tag.",
      "Using the class attribute.",
      "Using brackets [] inside the tag."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which CSS selector type has the highest priority (specificity)?",
    answers: [
      "Element selector (e.g., p)",
      "Class selector (e.g., .my-class)",
      "ID selector (e.g., #my-id)",
      "Universal selector (e.g., *)"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "How can you select all <p> elements that are inside a <div> using a descendant selector?",
    answers: [
      "div.p",
      "div > p",
      "div p",
      "div + p"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "What does the div > p selector match?",
    answers: [
      "Any <p> element that comes anywhere inside a <div>.",
      "Only <p> elements that are direct children of a <div>.",
      "Only the first <p> element inside a <div>.",
      "A <p> element that is placed immediately after a <div>."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "How do you separate multiple selectors in CSS to apply the exact same styles to all of them?",
    answers: [
      "With a space",
      "With a plus sign +",
      "With a comma ,",
      "With a semicolon ;"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which pseudo-class matches an element when a user moves their mouse pointer over it?",
    answers: [
      ":active",
      ":focus",
      ":hover",
      ":visited"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "Which pseudo-class targets an <input> element that is currently selected and ready for typing?",
    answers: [
      ":hover",
      ":focus",
      ":active",
      ":checked"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which CSS unit is an absolute unit of measurement?",
    answers: [
      "em",
      "rem",
      "px",
      "%"
    ],
    correct: 2
  },
  {
    level: 2,
    question: "What is the rem unit relative to in CSS?",
    answers: [
      "The font size of its immediate parent element.",
      "The font size of the root HTML element (<html>).",
      "The width of the browser viewport.",
      "The closest <div> container's size."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "What is the em unit relative to in CSS?",
    answers: [
      "The font size of the element itself or its parent.",
      "The exact screen resolution.",
      "The height of the viewport.",
      "The default browser font style."
    ],
    correct: 0
  },
  {
    level: 2,
    question: "Which CSS unit represents 1% of the width of the browser viewport?",
    answers: [
      "vh",
      "vw",
      "%",
      "px"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "Which property configuration includes padding and borders in an element's total width and height calculations?",
    answers: [
      "box-sizing: content-box;",
      "box-sizing: border-box;",
      "display: block;",
      "margin: collapse;"
    ],
    correct: 1
  },
  {
    level: 2,
    question: "What happens to an element when you set display: none;?",
    answers: [
      "The element becomes transparent but still takes up space in the layout.",
      "The element is completely hidden and takes up absolutely no space in the layout.",
      "The element moves off-screen to the left side.",
      "The element's text font size becomes zero."
    ],
    correct: 1
  },
  {
    level: 2,
    question: "What is the difference between display: none; and visibility: hidden;?",
    answers: [
      "They are identical in terms of functionality.",
      "display: none; leaves an empty space, while visibility: hidden; removes the space entirely.",
      "visibility: hidden; hides the element but it still takes up space in the layout.",
      "visibility: hidden; deletes the element permanently from the DOM tree."
    ],
    correct: 2
  },
  {
    level: 3,
    question: "What is the default value of the position property in CSS?",
    answers: [
      "static",
      "relative",
      "absolute",
      "fixed"
    ],
    correct: 0
  },
  {
    level: 3,
    question: "An element with position: absolute; positions itself relative to what?",
    answers: [
      "The browser window viewport only.",
      "Its immediate next sibling element.",
      "Its closest ancestor element that has a position value other than static.",
      "The top-left corner of the <body> only."
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which position value fixes an element relative to the browser viewport, keeping it in place even when scrolling?",
    answers: [
      "relative",
      "absolute",
      "fixed",
      "sticky"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which CSS property changes the stack order of overlapping absolute or relative positioned elements?",
    answers: [
      "layer-index",
      "z-index",
      "order",
      "float"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "How do you initialize a Flexbox layout container?",
    answers: [
      "layout: flexbox;",
      "flex: true;",
      "display: flex;",
      "align: flex;"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which CSS property changes the direction of flex items to stack vertically instead of horizontally?",
    answers: [
      "flex-wrap",
      "flex-direction: column;",
      "justify-content",
      "flex-axis"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which Flexbox property is used to align items along the MAIN axis (horizontally by default)?",
    answers: [
      "justify-content",
      "align-items",
      "align-content",
      "flex-flow"
    ],
    correct: 0
  },
  {
    level: 3,
    question: "Which Flexbox property is used to align items along the CROSS axis (vertically by default)?",
    answers: [
      "justify-content",
      "align-items",
      "flex-direction",
      "grid-align"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which CSS layout model is designed specifically for two-dimensional grid systems (rows and columns simultaneously)?",
    answers: [
      "Flexbox",
      "Block layout",
      "Grid",
      "Inline layout"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "How do you remove the default underline from a standard hyperlink (<a> tag) in CSS?",
    answers: [
      "text-style: none;",
      "text-decoration: none;",
      "font-decoration: clear;",
      "underline: false;"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which property specifies the spacing between lines of text inside a paragraph?",
    answers: [
      "letter-spacing",
      "word-spacing",
      "line-height",
      "text-indent"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which CSS property makes the borders of an element rounded?",
    answers: [
      "border-shape",
      "border-radius",
      "box-shadow",
      "border-style"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What is the scope of a variable declared with the var keyword?",
    answers: [
      "Block scope",
      "Function scope (or global if outside functions)",
      "Local scope only within loops",
      "It has no scope limitations"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What type of scope do let and const variables have?",
    answers: [
      "Block scope",
      "Function scope only",
      "Global scope only",
      "Page-level scope"
    ],
    correct: 0
  },
  {
    level: 3,
    question: "What happens if you try to reassign a value to a variable declared with const?",
    answers: [
      "It updates smoothly without any issues.",
      "The value shifts to undefined.",
      "It throws a TypeError error.",
      "The variable transforms automatically into a let variable."
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which arithmetic operator returns the division remainder (modulo)?",
    answers: [
      "/",
      "*",
      "%",
      "^"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which operator checks if two values are NOT equal in both value and data type strictly?",
    answers: [
      "!=",
      "<>",
      "!==",
      "===!"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "What is the logical NOT operator in JavaScript?",
    answers: [
      "&&",
      "||",
      "!",
      "~"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "What does the typeof operator do?",
    answers: [
      "It changes the data type of a variable.",
      "It returns a string indicating the data type of an unevaluated operand.",
      "It checks if a variable is defined.",
      "It prints a message directly to the screen."
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What value does a variable have if it was declared but never assigned an initial value?",
    answers: [
      "null",
      "0",
      "undefined",
      "NaN"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "What does null represent intentionally in JavaScript?",
    answers: [
      "The intentional absence of any object value.",
      "A programming error code.",
      "An uninitialized string variable.",
      "An infinite numerical calculation."
    ],
    correct: 0
  },
  {
    level: 3,
    question: "Which of the following evaluations results in a boolean value of false (Falsy value)?",
    answers: [
      "\"hello\"",
      "42",
      "0",
      "[] (empty array)"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which conditional statement is ideal for evaluating a single variable against multiple potential constant cases?",
    answers: [
      "if...else",
      "switch",
      "while",
      "for"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What is the primary purpose of the break statement inside a switch block?",
    answers: [
      "To crash the program safely.",
      "To skip the next line of code.",
      "To stop execution and prevent code from falling through to the next case automatically.",
      "To repeat the previous case execution."
    ],
    correct: 2
  },
  {
    level: 3,
    question: "What is the fundamental difference between a while loop and a do...while loop?",
    answers: [
      "A while loop always executes at least once.",
      "A do...while loop always executes its block at least once before checking the condition.",
      "A do...while loop runs faster.",
      "Only while loops can be stopped with a break."
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which method removes the LAST element from an array and returns that element?",
    answers: [
      "push()",
      "pop()",
      "shift()",
      "unshift()"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which array method removes the FIRST element from an array?",
    answers: [
      "pop()",
      "shift()",
      "unshift()",
      "slice()"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which array method adds one or more elements to the BEGINNING of an array?",
    answers: [
      "push()",
      "shift()",
      "unshift()",
      "concat()"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "How do you find the first index position of a specific element inside an array?",
    answers: [
      "search()",
      "find()",
      "indexOf()",
      "position()"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which syntax is used to create a standard Object literal structure?",
    answers: [
      "let user = [];",
      "let user = {};",
      "let user = ();",
      "let user = <>;"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "How do you access the age property of an object named person using dot notation?",
    answers: [
      "person[\"age\"]",
      "person.age",
      "person->age",
      "person(age)"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "Which built-in method converts all characters in a string to uppercase?",
    answers: [
      "toUpper()",
      "toUpperCase()",
      "capitalize()",
      "upper()"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What does Math.random() return?",
    answers: [
      "A floating-point, pseudo-random number between 0 (inclusive) and 1 (exclusive).",
      "A random integer between 1 and 100.",
      "A random negative number.",
      "The current system timestamp."
    ],
    correct: 0
  },
  {
    level: 3,
    question: "Which Math method rounds a number DOWN to the nearest integer?",
    answers: [
      "Math.round()",
      "Math.ceil()",
      "Math.floor()",
      "Math.down()"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which global function parses a string argument and returns an integer?",
    answers: [
      "parseInt()",
      "parseFloat()",
      "Integer()",
      "getNumber()"
    ],
    correct: 0
  },
  {
    level: 3,
    question: "Which keyword is used to stop function execution and send a value back to the caller?",
    answers: [
      "stop",
      "exit",
      "return",
      "output"
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which of the following shows the correct basic syntax for an ES6 Arrow Function?",
    answers: [
      "let myFunc = function() {}",
      "const myFunc = () => {};",
      "const myFunc -> {}",
      "function myFunc() => {}"
    ],
    correct: 1
  },
  {
    level: 3,
    question: "What are parameters in a function context?",
    answers: [
      "The names listed in the function definition baseline.",
      "The real values passed to the function when it is called.",
      "The local variables declared inside the function body.",
      "The external comments explaining the function behavior."
    ],
    correct: 0
  },
  {
    level: 3,
    question: "What are arguments in a function context?",
    answers: [
      "Errors that occur during code execution.",
      "The structural definition keys of a function.",
      "The actual values passed to and received by the function when it is invoked.",
      "Loops that fail to exit cleanly."
    ],
    correct: 2
  },
  {
    level: 3,
    question: "Which DOM method matches and returns the FIRST element that matches a specified CSS selector path?",
    answers: [
      "document.getElementById()",
      "document.getElementsByClassName()",
      "document.querySelector()",
      "document.querySelectorAll()"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What does document.querySelectorAll() return?",
    answers: [
      "A single element node.",
      "A standard JavaScript array.",
      "A static NodeList containing all matching elements.",
      "A raw text string of HTML."
    ],
    correct: 2
  },
  {
    level: 4,
    question: "How do you add a new class name to an element's class list dynamically in JS?",
    answers: [
      "element.className = \"new-class\";",
      "element.classList.add(\"new-class\");",
      "element.addClass(\"new-class\");",
      "element.setAttribute(\"class\", \"new-class\");"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which method removes an attribute (like disabled or src) completely from an HTML element?",
    answers: [
      "element.deleteAttribute()",
      "element.removeAttribute()",
      "element.clearAttribute()",
      "element.setAttribute()"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "How do you properly attach an event handler to an element without overwriting existing event handlers?",
    answers: [
      "element.onclick = myFunction;",
      "element.addEventListener(\"click\", myFunction);",
      "element.attachEvent(\"onclick\", myFunction);",
      "element.setClick(myFunction);"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which method inside an event handler stops the default native browser behavior (e.g., stops a form from submitting/refreshing)?",
    answers: [
      "event.stopPropagation()",
      "event.preventDefault()",
      "event.stopImmediatePropagation()",
      "return false"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which event triggers automatically when the initial HTML document has been completely parsed, without waiting for stylesheets or images to load?",
    answers: [
      "load",
      "DOMContentLoaded",
      "ready",
      "unload"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which property is used to access or modify the inline styling rules of a DOM element directly in JS?",
    answers: [
      "element.css",
      "element.style",
      "element.theme",
      "element.rules"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which HTML tag defines a table header cell, making the text bold and centered by default?",
    answers: [
      "<td>",
      "<tr>",
      "<th>",
      "<head>"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "Which tag is used to group the header content inside an HTML table structurally?",
    answers: [
      "<header>",
      "<trow>",
      "<thead>",
      "<tfoot>"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "Which tag groups the main body content blocks inside a table layout?",
    answers: [
      "<thead>",
      "<tbody>",
      "<tr>",
      "<content>"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which HTML element is used to display a scalar measurement within a known range (like a disk usage gauge)?",
    answers: [
      "<progress>",
      "<meter>",
      "<range>",
      "<scale>"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "What is the difference between <progress> and <meter> tags?",
    answers: [
      "<progress> shows task completion status, while <meter> shows a measurement within a known range.",
      "<meter> is only used for audio files.",
      "<progress> can only be manipulated with CSS.",
      "They are completely interchangeable tags."
    ],
    correct: 0
  },
  {
    level: 4,
    question: "What does HTTP stand for?",
    answers: [
      "Hypertext Technical Protocol",
      "Hypertext Transfer Protocol",
      "Hyperlink Transfer Program",
      "High Transfer Transmission Protocol"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which HTTP status code group represents standard Client Error codes?",
    answers: [
      "2xx",
      "3xx",
      "4xx",
      "5xx"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What does the HTTP 404 status code indicate?",
    answers: [
      "Internal Server Error",
      "Unauthorized Access",
      "Resource Not Found",
      "Request Timed Out"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "Which HTTP status code represents a successful server response?",
    answers: [
      "404",
      "500",
      "200",
      "301"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "Which HTTP status code represents an Internal Server Error?",
    answers: [
      "400",
      "403",
      "500",
      "502"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What does SEO stand for in modern web development?",
    answers: [
      "Secure Encryption Operations",
      "Search Engine Optimization",
      "System Element Order",
      "Script Execution Optimization"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "What is the main purpose of using alternative text (alt attribute) on images for accessibility?",
    answers: [
      "It allows screen readers to describe images to visually impaired users.",
      "It speeds up the image download speed.",
      "It changes the border color of the image container.",
      "It allows the image to be responsive."
    ],
    correct: 0
  },
  {
    level: 4,
    question: "What does ARIA stand for in web accessibility standards?",
    answers: [
      "Advanced Responsive Interface Architecture",
      "Accessible Rich Internet Applications",
      "Automated Resource Identification Array",
      "Adaptive Rich Interface Assets"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "What is a CSS reset stylesheet used for?",
    answers: [
      "To wipe out all custom styles written by developer errors.",
      "To reduce browser inconsistencies by neutralizing default built-in browser styles.",
      "To speed up the compilation of animations.",
      "To force the webpage to work offline."
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which tool built inside modern web browsers allows developers to inspect HTML elements and debug JS code?",
    answers: [
      "Terminal",
      "Source Controller",
      "Developer Tools (Inspect Element / Console)",
      "Text Editor Extension"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "Which CSS rule is used to apply different style conditions depending on the device screen width (Responsive Design)?",
    answers: [
      "@import",
      "@media",
      "@keyframes",
      "@font-face"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "What is the purpose of the CSS opacity property?",
    answers: [
      "It sets the rotation angle of an element.",
      "It manages the blur value of text shadow structures.",
      "It controls the transparency level of an element.",
      "It adjusts the font spacing width."
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What is the minimum value for the CSS opacity property (fully transparent)?",
    answers: [
      "0",
      "1",
      "-1",
      "100"
    ],
    correct: 0
  },
  {
    level: 4,
    question: "Which HTML tag is used to display preformatted text where spaces and line breaks are preserved exactly as typed?",
    answers: [
      "<code>",
      "<text>",
      "<pre>",
      "<samp>"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What does the JS method window.alert() do?",
    answers: [
      "It prints text quietly inside the terminal console.",
      "It displays a modal alert dialog box with a specified message and an OK button.",
      "It reloads the current page automatically.",
      "It closes the browser window."
    ],
    correct: 1
  },
  {
    level: 4,
    question: "Which CSS property changes the appearance of the mouse pointer when it hovers over an element?",
    answers: [
      "mouse-style",
      "pointer-events",
      "cursor",
      "hover-icon"
    ],
    correct: 2
  },
  {
    level: 4,
    question: "What is the correct CSS syntax to make a font weight bold?",
    answers: [
      "font-style: bold;",
      "font-weight: bold;",
      "text-transform: bold;",
      "font-thickness: heavy;"
    ],
    correct: 1
  },
  {
    level: 4,
    question: "What is the default display value of a <span> element?",
    answers: [
      "block",
      "inline",
      "inline-block",
      "flex"
    ],
    correct: 1
  }
];
