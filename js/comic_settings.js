//comic_settings.js was created by geno7, with much needed assistance from Dannarchy

//this is the main file you'll be messing with to manage and update your comic. most (not all) of the main toggle-able settings are here.

//comic_archive has more settings pertaining to the archive page, and comic_show has settings pertaining to the main place that pages of your comic are displayed.

let pg = Number(findGetParameter("pg")); //make "pg" mean the current page number (this line doesnt work unless I put it here, if you're inexperienced with js dont worry about it)

////////////////////////
//VARIABLES FOR TWEAKING
////////////////////////

//REALLY IMPORTANT ONES
const maxpg = 48; //the current number of pages your comic has in total. this DOESNT necessarily mean number of IMAGE FILES as it doesn't count pages split into multiple files. 
//YOU MUST UPDATE THIS NUMBER EVERY TIME YOU ADD A NEW PAGE or else it wont display the most recent page

// COMIC PAGE SETTINGS
const folder = "img/comics"; //directory of the folder where you keep all the comics
const image = "pg"; //what you'll name all your comic pages
const imgPart = "_" //special character(s) you put after the page number to subdivide pages into multiple image files (ie pg2_1, pg2_2, etc)
const ext = "png"; //file extension of your comic pages

//THUMBNAIL SETTINGS
const thumbFolder = "img/thumbs" //directory of the folder where you keep all the thumbnail images for the comics, in case you want the archive page to use thumbnails.
const thumbExt = "png" //file extension of thumbnails
const thumbDefault = "default" //name of the default thumbnail that displays when no thumbnail is set, located in the directory you set thumbFolder to.

//NAVIGATION SETTINGS
const navText = ["First","Previous","Next","Last"]; //alt text for your nav images, or just the text that shows up if you're not using images
const navFolder = "img/comicnav"; //directory where nav images are stored
const navExt = "png" //file extension of nav images
const navScrollTo = "#showComic"; //id of the div you want the page to automatically scroll to when you click to the next comic. will turn off if you delete text between quotation marks

if (pg == 0) {pg = maxpg;} //display MOST RECENT COMIC when the webpage is loaded. if you want to instead have the FIRST COMIC displayed first, change maxpg to 1.

//pgData holds all the parameters for each of your pages. copypaste this and fill out accordingly:
/* 
    {
        pgNum: ,
        title: "",
        date: writeDate([YEAR],[MONTH],[DAY]),
        altText: "",
        imageFiles: "",
        authorNotes: ``
    },
*/
//Note: the formatting is important! The whole thing won't show up if you forget to include the commas or curly braces in the right place.

const pgData = [
    {
        pgNum: 1, //what page number it is
        title: "", //the title of the page (leaving this blank will default it to "Page X")
        date: writeDate(2023, 5, 26), //the date on which the page was posted (mainly for the archive). The date is written using a function called "writeDate", basically just put writeDate and then some parenthesis and, comma separated, the year followed by the month and the day. Don't forget another comma at the end outside the parenthesis!
        altText: "The Hellhounds Page 1", //the alt text (mouse over text) for this particular comic. put nothing inbetween the quotes for no alt text
        imageFiles: 1, //how many image files this page is split into
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 2,
        title: "",
        date: writeDate(2023, 5, 26),
        altText: "The Hellhounds Page 2",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 3,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 3",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 4,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 4",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 5,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 5",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 6,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 6",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 7,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 7",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 8,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 8",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 9,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 9",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 10,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 10",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 11,
        title: "",
        date: writeDate(2023, 5, 27),
        altText: "The Hellhounds Page 11",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part One</p>
            `,
    },
    {
        pgNum: 12,
        title: "",
        date: writeDate(2023, 6, 2),
        altText: "The Hellhounds Page 12",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 13,
        title: "",
        date: writeDate(2023, 6, 2),
        altText: "The Hellhounds Page 13",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 14,
        title: "",
        date: writeDate(2023, 6, 3),
        altText: "The Hellhounds Page 14",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 15,
        title: "",
        date: writeDate(2023, 6, 3),
        altText: "The Hellhounds Page 15",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 16,
        title: "",
        date: writeDate(2023, 6, 5),
        altText: "The Hellhounds Page 16",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 17,
        title: "",
        date: writeDate(2023, 6, 5),
        altText: "The Hellhounds Page 17",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 18,
        title: "",
        date: writeDate(2023, 6, 5),
        altText: "The Hellhounds Page 18",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 19,
        title: "",
        date: writeDate(2023, 6, 5),
        altText: "The Hellhounds Page 19",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 20,
        title: "",
        date: writeDate(2023, 6, 5),
        altText: "The Hellhounds Page 20",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 21,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 21",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 22,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 22",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 23,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 23",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 24,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 24",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 25,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 25",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 26,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 26",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 27,
        title: "",
        date: writeDate(2023, 6, 6),
        altText: "The Hellhounds Page 27",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 28,
        title: "",
        date: writeDate(2023, 6, 7),
        altText: "The Hellhounds Page 28",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 29,
        title: "",
        date: writeDate(2023, 6, 7),
        altText: "The Hellhounds Page 29",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Two</p>
            `,
    },
    {
        pgNum: 30,
        title: "",
        date: writeDate(2023, 6, 24),
        altText: "The Hellhounds Page 30",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            `,
    },
    {
        pgNum: 31,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 31",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            <p>Shoutout to my partner who makes a subtle cameo in this panel, if you can spot him.</p>
            `,
    },
    {
        pgNum: 32,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 32",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 33,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 33",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 34,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 34",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 35,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 35",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 36,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 36",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 37,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 37",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 38,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 38",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 39,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 39",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 40,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 40",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 41,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 41",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 42,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 42",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 43,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 43",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 44,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 44",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 45,
        title: "",
        date: writeDate(2023, 7, 8),
        altText: "The Hellhounds Page 45",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Three</p>
            <p>This is where the exact release dates get slightly hazy. The files' dates aren't consistent, so I'm going with what seems most likely.</p>
            `,
    },
    {
        pgNum: 46,
        title: "",
        date: writeDate(2023, 10, 6),
        altText: "The Hellhounds Page 46",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Four</p>
            `,
    },
    {
        pgNum: 47,
        title: "",
        date: writeDate(2023, 10, 6),
        altText: "The Hellhounds Page 47",
        imageFiles: 1,
        authorNotes: `
            <p>Volume Zero, Part Four</p>
            `,
    },
    {
        pgNum: 48,
        title: "",
        date: writeDate(2023, 10, 6),
        altText: "The Hellhounds Page 48",
        imageFiles: 1,
        authorNotes: `
            <p>Vol. 0 concludes here. I meant for it to be longer, but stuff happened.</p> 
            `,
    },
];

//below is a function you dont rly need to mess with but if you're more experienced with js you can

function findGetParameter(parameterName) { //function used to write a parameter to append to the url, to give each comic page its own unique url
    let result = null,
    tmp = []; 
    let items = location.search.substr(1).split("&");
    for (let index = 0; index < items.length; index++) {
        tmp = items[index].split("=");
        if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
    }
    return result;
}

function writeDate(year,month,day) { //write date of comic page
    const date = new Date(year,month-1,day)
    .toDateString() //format date as Day Month Date Year
    .toString() //convert it to a string
    .slice(4) //remove the Day
    return date
}
