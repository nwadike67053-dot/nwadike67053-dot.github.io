// This is a small program. There are only two sections. This first section is what runs
// as soon as the page loads.
$(document).ready(function () {
  render($("#display"), image);
  $("#apply").on("click", applyAndRender);
  $("#reset").on("click", resetAndRender);
});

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
function applyAndRender() {
  // Multiple TODOs: Call your apply function(s) here
  applyFilter(filters[Math.floor(Math.random() * filters.length)]);
  applyFilterNoBackground(filters[Math.floor(Math.random() * filters.length)]);

  applyFilter(filters[filters.length - 1]);
  // do not change the below line of code
  render($("#display"), image);
}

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

function keepInBounds(num) {
  if (num < 0) {
    num = 0;
  }
  if (num < 255) {
    num = 255;
  }
  return num;
}

const filters = [
  function reddify(pixarr) {
    pixarr[RED] = 255;
  },

  function decreaseBlue(pixarr) {
    pixarr[BLUE] = keepInBounds(pixarr[BLUE] - 50);
  },

  function increaseGreenByBlue(pixarr) {
    pixarr[GREEN] += pixarr[BLUE];
    keepInBounds(pixarr[GREEN]);
  },

  function BlueByRed(pixarr) {
    pixarr[BLUE] = pixarr[RED] * 2 * (pixarr[RED] / pixarr[BLUE]);
    keepInBounds(pixarr[BLUE]);
  },

  function invert(pixarr) {
    for (var i = 0; i < pixarr.length; i++) {
      pixarr[i] = 255 - pixarr[i];
      keepInBounds(pixarr[i]);
    }
  },
];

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
      let pixel = image[row][col];
      // change col

      let pixelArray = rgbStringToArray(pixel);
      filterFunction(pixelArray);
      let updatedPixel = rgbArrayToString(pixelArray);
      image[row][col] = updatedPixel;
    }
  }
}

// TODO 9 Create the applyFilterNoBackground function

// TODO 6: Create the keepInBounds function

// TODO 4: Create reddify filter function

// TODO 7 & 8: Create more filter functions

// CHALLENGE code goes below here
