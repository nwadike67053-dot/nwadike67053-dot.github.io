// This is a small program. There are only two sections. This first section is what runs
// as soon as the page loads.
$(document).ready(function () {
  render($("#display"), image);
  $("#apply").on("click", applyAndRender);
  $("#reset").on("click", resetAndRender);

  $("#reddify").on("click", applyRed);
  $("#decrease_blue").on("click", decBlue);
  $("#inc_green_blue").on("click", greenIncBlue);
  $("#blue_by_red").on("click", blueByRed);
  $("#invert").on("click", invert);
});

function keepInBounds(num) {
  if (num < 0) {
    return 0;
  }
  if (num > 255) {
    return 255;
  } else {
    return num;
  }
}

const filters = [
  function reddify(pixarr) {
    pixarr[RED] = keepInBounds((pixarr[RED] += 75));
  },

  function decreaseBlue(pixarr) {
    pixarr[BLUE] = keepInBounds(pixarr[BLUE] - 50);
  },

  function increaseGreenByBlue(pixarr) {
    pixarr[GREEN] = keepInBounds((pixarr[GREEN] += pixarr[BLUE]));
  },

  function BlueByRed(pixarr) {
    pixarr[BLUE] = keepInBounds(
      (pixarr[RED] ^ 1.2) * (pixarr[RED] / pixarr[BLUE]),
    );
  },

  function invert(pixarr) {
    for (var i = 0; i < pixarr.length; i++) {
      pixarr[i] = keepInBounds(255 - pixarr[i]);
    }
  },
  //
];

/////////////////////////////////////////////////////////
//////// event handler functions are below here /////////
/////////////////////////////////////////////////////////

// this function resets the image to its original value; do not change this function
function resetAndRender() {
  reset();
  render($("#display"), image);
}

// this function applies the filters to the image and is where you should call
// all of your apply functions
// sometimes the button(s) just breaks ???  will work then suddenly stops
function applyAndRender() {
  // Multiple TODOs: Call your apply function(s) here
  let rand = Math.floor(Math.random() * filters.length);
  applyFilter(filters[rand]);
  //  applyFilterNoBackground(filters[Math.floor(Math.random() * filters.length)]);
  // do not change the below line of code
  render($("#display"), image);
}

function applyRed() {
  applyFilter(filters[0]);
  render($("#display"), image);
}

function decBlue() {
  applyFilter(filters[1]);
  render($("#display"), image);
}

function greenIncBlue() {
  applyFilter(filters[2]);
  render($("#display"), image);
}

function blueByRed() {
  applyFilter(filters[3]);
  render($("#display"), image);
}

function invert() {
  applyFilter(filters[4]);
  render($("#display"), image);
}
// this should be refactored,,, cant call .onclick jq w/ args so idk

/////////////////////////////////////////////////////////
// "apply" and "filter" functions should go below here //
/////////////////////////////////////////////////////////

// TODO 1, 2, 3 & 5: Create the applyFilter function here

function rgbStringToArray(rgbStr) {
  const rgbArr = rgbStr
    .substring(4, rgbStr.length - 1) // remove "rgb(" and ")"
    .replace(/ /g, "") // replace ' ' with ''
    .split(","); // separate into Array

  rgbArr[0] = Number(rgbArr[0]);
  rgbArr[1] = Number(rgbArr[1]);
  rgbArr[2] = Number(rgbArr[2]);

  return rgbArr;
}

function rgbArrayToString(rgbArray) {
  return "rgb(" + rgbArray[0] + "," + rgbArray[1] + "," + rgbArray[2] + ")";
}

function applyFilterNoBackground(filterFunction) {
  var backgroundColor = image[0][0];
  for (var row = 0; row < image.length - 1; row++) {
    for (var col = 0; col < image[row].length - 1; col++) {
      let pixel = image[row][col];

      if (pixel !== backgroundColor) {
        let pixelArray = rgbStringToArray(pixel);
        filterFunction(pixelArray);
        image[row][col] = rgbArrayToString(pixelArray);
      }
    }
  }
}

function applyFilter(filterFunction) {
  for (var row = 0; row < image.length; row++) {
    for (var col = 0; col < image[row].length; col++) {
      let pixelArray = rgbStringToArray(image[row][col]);
      filterFunction(pixelArray);
      image[row][col] = rgbArrayToString(pixelArray);
    }
  }
}

// TODO 9 Create the applyFilterNoBackground function

// TODO 6: Create the keepInBounds function

// TODO 4: Create reddify filter function

// TODO 7 & 8: Create more filter functions

// CHALLENGE code goes below here
