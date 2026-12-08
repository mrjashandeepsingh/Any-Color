const generateButton = document.querySelector('.generate-btn');
const logo = document.querySelector('.logo');
const masterBox = document.querySelector('.master-box');
const hexDisplays = document.querySelectorAll('.generated-clr-hex');
const hslDisplay = document.querySelector('.generated-clr-hsl');
const rgbDisplay = document.querySelector('.generated-clr-rgb');
const colorDisplay = document.querySelector('.bg-color-box');
const hexInput = document.querySelector('input[type="text"]');
const copyBoxes = document.querySelectorAll('.copy-box .box');
const colorSwatches = [
  document.querySelector('.clr1'),
  document.querySelector('.clr2'),
  document.querySelector('.clr3'),
  document.querySelector('.clr4'),
  document.querySelector('.clr5'),
  document.querySelector('.clr6'),
];

const hueSlider = document.getElementById('hue');
const saturationSlider = document.getElementById('saturation');
const lightnessSlider = document.getElementById('light');
const hueOutput = document.getElementById('hue-value');
const saturationOutput = document.getElementById('saturation-value');
const lightnessOutput = document.getElementById('light-value');

let shortcutInfo = true;
let colorHistory = [];
let activeColorIndex = 0;

function pushColorToHistory(color) {
  colorHistory.unshift(color);

  if (colorHistory.length > colorSwatches.length) {
    colorHistory.pop();
  }

  activeColorIndex = 0;
  renderColorHistory();
}

function renderColorHistory() {
  colorSwatches.forEach((swatch, index) => {
    const color = colorHistory[index];

    if (!color) return;

    swatch.style.backgroundColor = color.hex;
    swatch.title = color.hex;
    swatch.style.boxShadow = 'none';

    if (index === activeColorIndex && index !== 0) {
      swatch.style.border = '2px solid #000000';
    } else if (index === 0) {
      swatch.style.border = '2px solid rgba(255, 255, 255, 0.85)';
    } else {
      swatch.style.border = '2px solid transparent';
    }
  });
}

function getContrastTextColor(hex) {
  let normalizedHex = hex.replace(/^#/, '');

  if (normalizedHex.length === 3) {
    normalizedHex = normalizedHex.replace(/./g, '$&$&');
  }

  const red = parseInt(normalizedHex.slice(0, 2), 16);
  const green = parseInt(normalizedHex.slice(2, 4), 16);
  const blue = parseInt(normalizedHex.slice(4, 6), 16);
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000;

  return brightness >= 128 ? '#000000' : '#ffffff';
}

function applyColor(hex, { hue, saturation, lightness }, options = {}) {
  const { syncSliders = true, syncInput = true } = options;
  const contrastColor = getContrastTextColor(hex);


  colorDisplay.style.background = hex;
  colorDisplay.style.color = contrastColor;
  generateButton.style.borderColor = `${contrastColor}66`;
  logo.style.borderColor = `${contrastColor}66`;
  // colorSwatches[0].style.backgroundColor = hex;

  hexDisplays.forEach((display) => {
    if (display !== hexInput) display.innerText = hex;
  });

  if (syncInput) {
    hexInput.value = hex;
  }

  hslDisplay.innerText = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  rgbDisplay.innerText = hexToRgb(hex);

  if (syncSliders) {
    hueSlider.value = hue;
    saturationSlider.value = saturation;
    lightnessSlider.value = lightness;
  }

  hueOutput.textContent = hue;
  saturationOutput.textContent = saturation;
  lightnessOutput.textContent = lightness;

  updateTrack(hueSlider);
  updateTrack(saturationSlider);
  updateTrack(lightnessSlider);
}

function getRandomHslColor() {
  return {
    hue: Math.floor(Math.random() * 360),
    saturation: Math.floor(Math.random() * 101),
    lightness: Math.floor(Math.random() * 101),
  };
}

function hexToRgb(hex) {
  let normalizedHex = hex.replace(/^#/, '');

  if (normalizedHex.length === 3) {
    normalizedHex = normalizedHex.replace(/./g, '$&$&');
  }

  const red = parseInt(normalizedHex.slice(0, 2), 16);
  const green = parseInt(normalizedHex.slice(2, 4), 16);
  const blue = parseInt(normalizedHex.slice(4, 6), 16);

  return `rgb(${red}, ${green}, ${blue})`;
}

function hexToHsl(hex) {
  let normalizedHex = hex.replace(/^#/, '');

  if (normalizedHex.length === 3) {
    normalizedHex = normalizedHex.replace(/./g, '$&$&');
  }

  const red = parseInt(normalizedHex.slice(0, 2), 16) / 255;
  const green = parseInt(normalizedHex.slice(2, 4), 16) / 255;
  const blue = parseInt(normalizedHex.slice(4, 6), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  let hue = 0;
  let saturation = 0;
  const lightness = (max + min) / 2;

  if (max !== min) {
    const delta = max - min;

    saturation =
      lightness > 0.5
        ? delta / (2 - max - min)
        : delta / (max + min);
    hue =
      max === red
        ? (green - blue) / delta + (green < blue ? 6 : 0)
        : max === green
          ? (blue - red) / delta + 2
          : (red - green) / delta + 4;
    hue /= 6;
  }

  return {
    hue: Math.round(hue * 360),
    saturation: Math.round(saturation * 100),
    lightness: Math.round(lightness * 100),
  };
}

function hslToHex(hue, saturation, lightness) {
  const normalizedHue = ((hue % 360) + 360) % 360;
  const normalizedSaturation = saturation / 100;
  const normalizedLightness = lightness / 100;
  const chroma =
    (1 - Math.abs(2 * normalizedLightness - 1)) * normalizedSaturation;
  const secondComponent =
    chroma * (1 - Math.abs(((normalizedHue / 60) % 2) - 1));
  const matchValue = normalizedLightness - chroma / 2;
  let red = 0;
  let green = 0;
  let blue = 0;

  if (normalizedHue < 60) {
    [red, green, blue] = [chroma, secondComponent, 0];
  } else if (normalizedHue < 120) {
    [red, green, blue] = [secondComponent, chroma, 0];
  } else if (normalizedHue < 180) {
    [red, green, blue] = [0, chroma, secondComponent];
  } else if (normalizedHue < 240) {
    [red, green, blue] = [0, secondComponent, chroma];
  } else if (normalizedHue < 300) {
    [red, green, blue] = [secondComponent, 0, chroma];
  } else {
    [red, green, blue] = [chroma, 0, secondComponent];
  }

  const toHex = (channel) =>
    Math.round((channel + matchValue) * 255)
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
}

function updateTrack(slider) {
  const min = Number(slider.min) || 0;
  const max = Number(slider.max) || 100;
  const ratio = (slider.value - min) / (max - min);
  const stop = `calc(${ratio * 100}% + ${6 - ratio * 12}px)`;

  slider.style.background = `linear-gradient(to right, #0060df ${stop}, #2a2a2e ${stop})`;
}

function initApp() {
  for (let index = 0; index < colorSwatches.length; index += 1) {
    const hsl = getRandomHslColor();
    const hex = hslToHex(hsl.hue, hsl.saturation, hsl.lightness);

    pushColorToHistory({ hex, hsl });
  }

  const activeColor = colorHistory[0];
  applyColor(activeColor.hex, activeColor.hsl);

  
}

document.addEventListener('keydown', (event) => {
  if (event.target.matches('input')) return;
  if (event.code !== 'Space') return;

  event.preventDefault();
  generateButton.click();

  const Info = document.querySelector('.shortcut-info');
  const body = document.querySelector('body');
  if (shortcutInfo) {
    body.removeChild(Info);
  }
});

colorSwatches.forEach((swatch, index) => {
  swatch.style.cursor = 'pointer';
  swatch.addEventListener('click', () => {
    const selectedColor = colorHistory[index];

    if (!selectedColor) return;

    activeColorIndex = index;
    renderColorHistory();
    applyColor(selectedColor.hex, selectedColor.hsl);
  });
});

copyBoxes.forEach((box) => {
  box.style.cursor = 'pointer';
  box.addEventListener('click', () => {
    const valueElement = box.querySelector('h5');

    if (!valueElement) return;

    const textToCopy = valueElement.innerText.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
      const labelElement = box.querySelector('p');

      if (!labelElement) return;

      const originalLabel =
        labelElement.dataset.original || labelElement.innerText;

      labelElement.dataset.original = originalLabel;
      labelElement.innerText = 'Copied!';

      clearTimeout(box._copyTimer);
      box._copyTimer = setTimeout(() => {
        labelElement.innerText = originalLabel;
      }, 1200);
    });
  });
});

[hueSlider, saturationSlider, lightnessSlider].forEach((slider) => {
  slider.addEventListener('input', () => {
    const hue = Number(hueSlider.value);
    const saturation = Number(saturationSlider.value);
    const lightness = Number(lightnessSlider.value);
    const hex = hslToHex(hue, saturation, lightness);

    applyColor(hex, { hue, saturation, lightness }, { syncSliders: false });
  });
});

generateButton.addEventListener('click', () => {
  const hsl = getRandomHslColor();
  const hex = hslToHex(hsl.hue, hsl.saturation, hsl.lightness);

  pushColorToHistory({ hex, hsl });
  applyColor(hex, hsl);
});



hexInput.addEventListener('input', () => {
  const rawHex = hexInput.value.trim();
  const cleanHex = rawHex.startsWith('#') ? rawHex : `#${rawHex}`;

  if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(cleanHex)) return;

  const normalizedHex =
    cleanHex.length === 4
      ? `#${cleanHex[1]}${cleanHex[1]}${cleanHex[2]}${cleanHex[2]}${cleanHex[3]}${cleanHex[3]}`
      : cleanHex;
  const hsl = hexToHsl(normalizedHex);
  // colorSwatches[0].style.backgroundColor = normalizedHex;
  applyColor(normalizedHex, hsl, { syncInput: false });

});

const upClrBox = document.querySelector('.up-clr-box');
const inputBox = document.querySelector('.input-box');

function moveGenerateButton() {
  if (window.innerWidth <= 768) {
    if (generateButton.parentElement !== inputBox) {
      inputBox.append(generateButton);
    }
  }
  else {
    if (generateButton.parentElement == inputBox) {
      upClrBox.append(generateButton);
    }
  }
}

window.addEventListener('resize', moveGenerateButton);
moveGenerateButton();


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
