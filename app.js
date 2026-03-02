// Main Application Logic

class VegetableVoiceApp {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.matcher = new VegetableMatcher(VEGETABLES);

        this.initElements();
        this.initSpeechRecognition();
        this.initEventListeners();
        this.initPWA();
    }

    initElements() {
        // States
        this.idleState = document.getElementById('idle-state');
        this.listeningState = document.getElementById('listening-state');
        this.processingState = document.getElementById('processing-state');
        this.successState = document.getElementById('success-state');
        this.multipleState = document.getElementById('multiple-state');
        this.errorState = document.getElementById('error-state');

        // Elements
        this.micButton = document.getElementById('mic-button');
        this.statusText = document.getElementById('status-text');
        this.notSupported = document.getElementById('not-supported');

        // Success state elements
        this.vegetableName = document.getElementById('vegetable-name');
        this.shortCode = document.getElementById('short-code');
        this.recognizedInput = document.getElementById('recognized-input');
        this.confidenceScore = document.getElementById('confidence-score');

        // Other state elements
        this.recognizedText = document.getElementById('recognized-text');
        this.optionsList = document.getElementById('options-list');
        this.errorText = document.getElementById('error-text');
    }

    async initSpeechRecognition() {
        // Check for browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            this.showNotSupported();
            return;
        }

        // Request microphone permission upfront
        try {
            await this.requestMicrophonePermission();
        } catch (error) {
            console.log('Microphone permission will be requested on first use');
        }

        // Initialize speech recognition
        this.recognition = new SpeechRecognition();
        this.recognition.lang = 'en-US';
        this.recognition.interimResults = false;
        this.recognition.maxAlternatives = 3;
        this.recognition.continuous = false;

        // Event handlers
        this.recognition.onstart = () => {
            this.isListening = true;
            this.showListening();
        };

        this.recognition.onresult = (event) => {
            // Try all alternatives for best match
            const results = Array.from({ length: event.results[0].length }, (_, i) => ({
                transcript: event.results[0][i].transcript,
                confidence: event.results[0][i].confidence
            }));
            this.handleRecognitionResult(results[0].transcript, results[0].confidence);
        };

        this.recognition.onerror = (event) => {
            // Ignore no-speech — it fires when mic times out silently
            if (event.error === 'no-speech') {
                this.showReady();
                return;
            }
            // On network error, retry once with en-US if we were using another lang
            if (event.error === 'network' && this.recognition.lang !== 'en-US') {
                this.recognition.lang = 'en-US';
                this.startListening();
                return;
            }
            this.handleRecognitionError(event.error);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this.micButton.classList.remove('listening');
        };
    }

    // Request microphone permission upfront to avoid repeated prompts
    async requestMicrophonePermission() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            return;
        }

        try {
            // Request permission by getting media stream
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            // Stop all tracks immediately
            stream.getTracks().forEach(track => track.stop());
            console.log('Microphone permission granted');
        } catch (error) {
            console.warn('Microphone permission denied or not available:', error);
            throw error;
        }
    }

    initEventListeners() {
        this.micButton.addEventListener('click', () => {
            if (this.isListening) {
                this.stopListening();
            } else {
                this.startListening();
            }
        });
    }

    initPWA() {
        // Handle PWA install prompt
        let deferredPrompt;
        const installBanner = document.getElementById('install-banner');
        const installButton = document.getElementById('install-button');
        const dismissInstall = document.getElementById('dismiss-install');

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installBanner.classList.remove('hidden');
        });

        installButton.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                deferredPrompt = null;
                installBanner.classList.add('hidden');
            }
        });

        dismissInstall.addEventListener('click', () => {
            installBanner.classList.add('hidden');
        });
    }

    startListening() {
        if (!this.recognition) {
            this.showError('Speech recognition not available');
            return;
        }

        // Prevent multiple starts
        if (this.isListening) {
            return;
        }

        try {
            this.recognition.start();
            this.micButton.classList.add('listening');
            this.statusText.textContent = 'Tap to stop';
            this.vibrate(50);
        } catch (error) {
            // If recognition is already started, this will throw
            // Ignore "already started" errors
            if (error.message && error.message.includes('already started')) {
                console.log('Recognition already started');
            } else {
                console.error('Start listening error:', error);
                this.showError('Failed to start listening');
            }
        }
    }

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.statusText.textContent = 'Tap to speak';
            this.showReady();
        }
    }

    handleRecognitionResult(transcript, confidence) {
        console.log('Recognized:', transcript, 'Confidence:', confidence);

        this.showProcessing(transcript);

        // Small delay to show processing state
        setTimeout(() => {
            const result = this.matcher.findBestMatch(transcript);
            this.displayResult(result, transcript);
        }, 300);
    }

    handleRecognitionError(error) {
        console.error('Recognition error:', error);

        let message = 'Please try again';

        switch (error) {
            case 'no-speech':
                message = 'No speech detected';
                break;
            case 'audio-capture':
                message = 'Microphone not available';
                break;
            case 'not-allowed':
                message = 'Microphone permission denied';
                break;
            case 'network':
                message = 'Network error – the speech API needs internet. Check your connection and try again.';
                break;
        }

        this.showError(message);
    }

    displayResult(result, transcript) {
        switch (result.type) {
            case 'exact':
            case 'fuzzy':
                this.showSuccess(result.vegetable, transcript, result.confidence);
                this.vibrate(100);
                // Auto-reset after 3 seconds
                setTimeout(() => this.showReady(), 3000);
                break;

            case 'multiple':
                this.showMultipleOptions(result.vegetables, transcript);
                break;

            case 'no_match':
                this.showNotFound(transcript);
                this.vibrate(200);
                setTimeout(() => this.showReady(), 2500);
                break;
        }
    }

    // State Display Methods
    hideAllStates() {
        this.idleState.classList.add('hidden');
        this.listeningState.classList.add('hidden');
        this.processingState.classList.add('hidden');
        this.successState.classList.add('hidden');
        this.multipleState.classList.add('hidden');
        this.errorState.classList.add('hidden');
    }

    showReady() {
        this.hideAllStates();
        this.idleState.classList.remove('hidden');
        this.statusText.textContent = 'Tap to speak';
    }

    showListening() {
        this.hideAllStates();
        this.listeningState.classList.remove('hidden');
        this.statusText.textContent = 'Tap to stop';
    }

    showProcessing(text) {
        this.hideAllStates();
        this.processingState.classList.remove('hidden');
        this.recognizedText.textContent = `"${text}"`;
        this.statusText.textContent = 'Processing...';
    }

    showSuccess(vegetable, transcript, confidence) {
        this.hideAllStates();
        this.successState.classList.remove('hidden');
        this.vegetableName.textContent = vegetable.name;
        this.shortCode.textContent = vegetable.shortCode;
        this.recognizedInput.textContent = `Recognized: "${transcript}"`;

        if (confidence < 1.0) {
            this.confidenceScore.textContent = `Confidence: ${Math.round(confidence * 100)}%`;
            this.confidenceScore.style.display = 'block';
        } else {
            this.confidenceScore.style.display = 'none';
        }

        this.statusText.textContent = 'Tap for next';
    }

    showMultipleOptions(vegetables, transcript) {
        this.hideAllStates();
        this.multipleState.classList.remove('hidden');
        this.statusText.textContent = `Found ${vegetables.length} options`;

        this.optionsList.innerHTML = '';
        vegetables.forEach(vegetable => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.innerHTML = `
                <span class="option-name">${vegetable.name}</span>
                <span class="option-code">${vegetable.shortCode}</span>
            `;
            button.addEventListener('click', () => {
                this.showSuccess(vegetable, transcript, 0.8);
                this.vibrate(100);
                setTimeout(() => this.showReady(), 3000);
            });
            this.optionsList.appendChild(button);
        });
    }

    showNotFound(transcript) {
        this.hideAllStates();
        this.errorState.classList.remove('hidden');
        this.errorText.textContent = `"${transcript}" not in dictionary`;
        this.statusText.textContent = 'Try again';
    }

    showError(message) {
        this.hideAllStates();
        this.errorState.classList.remove('hidden');
        this.errorText.textContent = message;
        this.statusText.textContent = 'Tap to retry';
        setTimeout(() => this.showReady(), 2500);
    }

    showNotSupported() {
        this.notSupported.classList.remove('hidden');
        this.micButton.disabled = true;
    }

    // Utility: Vibrate device
    vibrate(duration = 100) {
        if ('vibrate' in navigator) {
            navigator.vibrate(duration);
        }
        // Visual feedback
        document.body.classList.add('vibrate');
        setTimeout(() => document.body.classList.remove('vibrate'), 300);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new VegetableVoiceApp();
});
