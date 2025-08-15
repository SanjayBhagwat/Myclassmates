const fileInput = document.getElementById('file-input');
const imageContainer = document.getElementById('image-container');
const recognizeButton = document.getElementById('recognize-button');
const textContainer = document.getElementById('text-container');

let imageFile = null;

fileInput.addEventListener('change', (event) => {
    imageFile = event.target.files[0];
    if (imageFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            imageContainer.innerHTML = '';
            imageContainer.appendChild(img);
        };
        reader.readAsDataURL(imageFile);
    }
});

recognizeButton.addEventListener('click', async () => {
    if (imageFile) {
        textContainer.innerHTML = 'Recognizing...';
        const { data } = await Tesseract.recognize(
            imageFile,
            'eng',
            { logger: m => console.log(m) }
        );

        textContainer.innerHTML = '';
        data.words.forEach(word => {
            const span = document.createElement('span');
            span.textContent = word.text + ' ';
            span.className = 'word';
            textContainer.appendChild(span);
        });

    } else {
        alert('Please select an image file first.');
    }
});

textContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('word')) {
        event.target.classList.toggle('selected');
    }
});

const generateExcelButton = document.getElementById('generate-excel-button');

generateExcelButton.addEventListener('click', async () => {
    const selectedWords = document.querySelectorAll('.word.selected');
    if (selectedWords.length === 0) {
        alert('Please select some words first.');
        return;
    }

    const data = Array.from(selectedWords).map(word => [{ value: word.textContent.trim() }]);

    await writeXlsxFile(data, {
        fileName: 'document_data.xlsx'
    });
});
