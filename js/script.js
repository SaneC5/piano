$(document).ready(function() {
    const soundMap = {
        sound1: 'aud/C.mp3',
        sound2: 'aud/Db.mp3',
        sound3: 'aud/D.mp3',
        sound4: 'aud/Eb.mp3',
        sound5: 'aud/E.mp3',
        sound6: 'aud/F.mp3',
        sound7: 'aud/Gb.mp3',
        sound8: 'aud/G.mp3',
        sound9: 'aud/Ab.mp3',
        sound10: 'aud/A.mp3',
        sound11: 'aud/Bb.mp3',
        sound12: 'aud/B.mp3',
        sound13: 'aud/C1.mp3',
        sound14: 'aud/Db1.mp3',
        sound15: 'aud/D1.mp3',
        sound16: 'aud/Eb1.mp3',
        sound17: 'aud/E1.mp3',
        sound18: 'aud/F1.mp3',
        sound19: 'aud/Gb1.mp3',
        sound20: 'aud/G1.mp3',
        sound21: 'aud/Ab1.mp3',
        sound22: 'aud/A1.mp3',
        sound23: 'aud/Bb1.mp3',
        sound24: 'aud/B1.mp3',
    };

    // Function to play sound and show music symbol animation
    function playSound(soundKey) {
        const audio = new Audio(soundMap[soundKey]);
        audio.play();

        // Find the button and the music symbol
        const $button = $(`.sound-btnw[data-sound="${soundKey}"], .sound-btnb[data-sound="${soundKey}"]`);
        const $symbol = $button.find('.music-symbol');
        
        // Show the symbol and trigger the animation
        $symbol.css({
            opacity: 1,
            transform: 'translateX(-50%) translateY(-100px) scale(1.7)',
        });

        // Reset animation after 1 second
        setTimeout(() => {
            $symbol.css({
                opacity: 0,
                transform: 'translateX(-50%) translateY(0) scale(1)',
            });
        }, 1000);
    }

    // Add click event listeners to the buttons
    $('.sound-btnw, .sound-btnb').on('click', function() {
        const soundKey = $(this).data('sound');
        playSound(soundKey);
    });

    // Listen for keyboard events
    $(document).on('keydown', function(event) {
        const soundKeyMap = {
            'z': 'sound1',
            's': 'sound2',
            'x': 'sound3',
            'd': 'sound4',
            'c': 'sound5',
            'v': 'sound6',
            'g': 'sound7',
            'b': 'sound8',
            'h': 'sound9',
            'n': 'sound10',
            'j': 'sound11',
            'm': 'sound12',
            'q': 'sound13',
            '2': 'sound14',
            'w': 'sound15',
            '3': 'sound16',
            'e': 'sound17',
            'r': 'sound18',
            '5': 'sound19',
            't': 'sound20',
            '6': 'sound21',
            'y': 'sound22',
            '7': 'sound23',
            'u': 'sound24'
        };
        
        const soundKey = soundKeyMap[event.key];
        if (soundKey) {
            playSound(soundKey);
        }
    });
});
