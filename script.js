const dropZone = document.getElementById('drop-zone');
const imageInput = document.getElementById('image-input');
const resultArea = document.getElementById('result-area');
const processing = document.getElementById('processing');

dropZone.onclick = () => imageInput.click();

imageInput.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
        compressImage(file);
    }
};

function compressImage(file) {
    processing.classList.remove('hidden');
    resultArea.classList.add('hidden');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Quality maintain karne ke liye original dimensions use karte hain
            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            // Smart Compression Logic
            // Image quality ko 0.7 rakha hai jo size drastically kam karta hai 
            // par human eye ko difference pata nahi chalta.
            const compressedData = canvas.toDataURL('image/jpeg', 0.7);

            showResult(compressedData, file.size);
        };
    };
}

function showResult(dataUrl, oldSize) {
    processing.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // Size calculation
    const newSizeInBytes = Math.round((dataUrl.length * 3) / 4);
    
    document.getElementById('old-size').innerText = (oldSize / (1024 * 1024)).toFixed(2) + " MB";
    document.getElementById('new-size').innerText = (newSizeInBytes / 1024).toFixed(2) + " KB";

    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.href = dataUrl;
    downloadBtn.download = "compressed_visualshrink.jpg";
}