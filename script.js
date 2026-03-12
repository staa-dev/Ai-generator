document.addEventListener('DOMContentLoaded', function() {
    // Ambil elemen DOM
    const promptInput = document.getElementById('prompt');
    const generateBtn = document.getElementById('generateBtn');
    const resultSection = document.getElementById('resultSection');
    const generatedImage = document.getElementById('generatedImage');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const downloadBtn = document.getElementById('downloadBtn');
    const regenerateBtn = document.getElementById('regenerateBtn');
    const sizeSelect = document.getElementById('size');
    const modelSelect = document.getElementById('model');

    // Base URL Pollinations AI
    const BASE_URL = 'https://image.pollinations.ai/prompt/';

    // Fungsi untuk generate gambar
    async function generateImage() {
        const prompt = promptInput.value.trim();
        
        if (!prompt) {
            showError('Masukkan deskripsi gambar terlebih dahulu!');
            return;
        }

        // Tampilkan loading
        showLoading(true);
        hideError();
        resultSection.style.display = 'none';

        try {
            // Ambil ukuran dan model
            const size = sizeSelect.value;
            const model = modelSelect.value;
            
            // Encode prompt untuk URL
            const encodedPrompt = encodeURIComponent(prompt);
            
            // Buat URL dengan parameter
            let imageUrl = `${BASE_URL}${encodedPrompt}`;
            
            // Tambahkan parameter opsional
            const params = [];
            
            // Pisahkan ukuran
            if (size) {
                const [width, height] = size.split('x');
                params.push(`width=${width}`);
                params.push(`height=${height}`);
            }
            
            // Tambahkan model jika bukan default
            if (model !== 'flux') {
                params.push(`model=${model}`);
            }
            
            // Gabungkan parameter ke URL
            if (params.length > 0) {
                imageUrl += `?${params.join('&')}`;
            }
            
            // Tambahkan seed random agar gambar berbeda setiap kali
            imageUrl += `${params.length > 0 ? '&' : '?'}seed=${Math.floor(Math.random() * 10000)}`;
            
            console.log('Generating image from:', imageUrl);

            // Pollinations AI akan langsung mengembalikan gambar
            // Kita hanya perlu memuatnya di img tag
            generatedImage.src = imageUrl;
            
            // Tunggu gambar selesai dimuat
            await new Promise((resolve, reject) => {
                generatedImage.onload = resolve;
                generatedImage.onerror = () => reject(new Error('Gagal memuat gambar'));
                
                // Timeout setelah 30 detik
                setTimeout(() => reject(new Error('Timeout')), 30000);
            });

            // Sembunyikan loading dan tampilkan hasil
            showLoading(false);
            resultSection.style.display = 'block';
            
        } catch (err) {
            console.error('Error:', err);
            showLoading(false);
            showError('Gagal generate gambar. Coba lagi dengan prompt yang berbeda.');
        }
    }

    // Fungsi download gambar
    function downloadImage() {
        const imgSrc = generatedImage.src;
        if (!imgSrc) return;
        
        // Buat link download
        const link = document.createElement('a');
        link.href = imgSrc;
        link.download = `ai-image-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Utility functions
    function showLoading(show) {
        loading.style.display = show ? 'block' : 'none';
        generateBtn.disabled = show;
    }

    function showError(message) {
        error.textContent = message;
        error.style.display = 'block';
        setTimeout(hideError, 5000);
    }

    function hideError() {
        error.style.display = 'none';
    }

    // Event listeners
    generateBtn.addEventListener('click', generateImage);
    downloadBtn.addEventListener('click', downloadImage);
    
    regenerateBtn.addEventListener('click', () => {
        generateImage();
    });

    promptInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateImage();
        }
    });

    // Contoh prompt random untuk inspirasi
    const examplePrompts = [
        "kucing astronaut di luar angkasa, gaya retro",
        "pemandangan gunung fuji di malam hari, lampu kota",
        "robot sedang minum kopi di kafe vintage",
        "putri duyung di kota bawah laut, gaya art nouveau",
        "naga cyberpunk terbang di atas kota neon"
    ];

    // Tampilkan prompt random setiap 10 detik sebagai inspirasi
    let promptIndex = 0;
    setInterval(() => {
        promptInput.placeholder = `Contoh: ${examplePrompts[promptIndex]}`;
        promptIndex = (promptIndex + 1) % examplePrompts.length;
    }, 10000);
});