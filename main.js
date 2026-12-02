const zodiac_signs = [
    {
        start_month: 12,
        start_day: 22,
        name: "Capricorn",
        end_month: 1,
        end_day: 19,
        sound: "assets/audio/capricorn.mp3",
        image: "assets/flowers/capricorn.jpg",
        description: "Strong, determined and resilient."
    },
    {
        start_month: 1,
        start_day: 20,
        name: "Aquarius",
        end_month: 2,
        end_day: 18,
        sound: "assets/audio/aquarius.mp3",
        image: "assets/flowers/aquarius.jpg",
        description: "Independent, distinctive, and unconventional."
    },
    {
        
        start_month: 2,
        start_day: 19,
        name: "Pisces",
        end_month: 3,
        end_day: 20,
        sound: "assets/audio/pisces.mp3",
        image: "assets/flowers/pisces.jpg",
        description: "Compassionate, artistic, and intuitive."
    },
    {
        start_month: 3,
        start_day: 21,
        name: "Aries",
        end_month: 4,
        end_day: 19,
        sound: "assets/audio/aries.mp3",
        image: "assets/flowers/aries.jpg",
        description: "Energetic, confident, and bold."
    },
    {
        start_month: 4,
        start_day: 20,
        name: "Taurus",
        end_month: 5,
        end_day: 20,
        sound: "assets/audio/taurus.mp3",
        image: "assets/flowers/taurus.jpg",
        description: "Beautiful, luxurious, and sensual."

    },
    {
        start_month: 5,
        start_day: 21,
        name: "Gemini",
        end_month: 6,
        end_day: 20,
        sound: "assets/audio/gemini.mp3",
        image: "assets/flowers/gemini.jpg",
        description: "Adaptable, versatile, and expressive."
    },
    {
        start_month: 6,
        start_day: 21,
        name: "Cancer",
        end_month: 7,
        end_day: 22,
        sound: "assets/audio/cancer.mp3",
        image: "assets/flowers/cancer.jpg",
        description: "Caring, soft, and protective."
    },
    {
        start_month: 7,
        start_day: 23,
        name: "Leo",
        end_month: 8,
        end_day: 22,
        sound: "assets/audio/leo.mp3",
        image: "assets/flowers/leo.jpg",
        description: "Confident, generous, and enthusiastic."
    },
    {
        start_month: 8,
        start_day: 23,
        name: "Virgo",
        end_month: 9,
        end_day: 22,
        sound: "assets/audio/virgo.mp3",
        image: "assets/flowers/virgo.jpg",
        description: "Practical, detailed, and analytical."
    },
    {
        start_month: 9,
        start_day: 23,
        name: "Libra",
        end_month: 10,
        end_day: 22,
        sound: "assets/audio/libra.mp3",
        image: "assets/flowers/libra.jpg",
        description: "Elegant, beautiful, and balanced."
    },
    {
        start_month: 10,
        start_day: 23,
        name: "Scorpio",
        end_month: 11,
        end_day: 21,
        sound: "assets/audio/scorpio.mp3",
        image: "assets/flowers/scorpio.jpg",
        description: "Passionate, intense, and mysterious."
    },
    {
        start_month: 11,
        start_day: 22,
        name: "Sagittarius",
        end_month: 12,
        end_day: 21,
        sound: "assets/audio/sagittarius.mp3",
        image: "assets/flowers/sagittarius.jpg",
        description: "Adventurous, optimistic, and energetic."
    }
];

const output = document.querySelector('#output')
const sign_display = document.querySelector('#sign-display')
const button = document.querySelector('#search')
const date_input = document.querySelector('#birth-date')
const flower_image = document.querySelector('#flower-image')
const flower_description = document.querySelector('#flower-description')
const help_screen = document.querySelector('#help-screen');
const help_button = document.querySelector('#help-button');
const close_help = document.querySelector('#close-help');

function show_zodiac_flower() {
   
    console.log(`Showing zodiac flower for clicked zodiac sign`);
}

function open_help_screen() {
    console.log(`Opening help screen`);
    document.querySelector('#help-screen').hidden = false;
}

function show_result(zodiac_flower) {
    output.textContent =
        "Your Zodiac flower is: " +
        zodiac_flower.name;

    flower_image.src =
        zodiac_flower.image;
    flower_image.alt = zodiac_flower.name;

    flower_description.textContent =
        zodiac_flower.description;

    play_zodiac_sound(zodiac_flower);
}
/* I used vs code AI to show me how to make a funtion show result with the name and description */

for (let i = 0; i < zodiac_signs.length; i++) {
    console.log(`${i+1}. ${zodiac_signs[i].name}`)
};

function get_zodiac_flower(month_get, date_get) {
    for (const zodiac_sign of zodiac_signs) {
    const start_m_d = month_get === zodiac_sign.start_month && date_get >= zodiac_sign.start_day;
    const end_m_d = month_get === zodiac_sign.end_month && date_get <= zodiac_sign.end_day;
    if (start_m_d || end_m_d) {
        return zodiac_sign;
    }    }
    return null;
}

button.addEventListener('click', function() {
    const selected_date = new Date(date_input.value);
    const date_get = selected_date.getDate();
    const month_get = selected_date.getMonth() + 1; 
    const zodiac_flower = get_zodiac_flower(month_get, date_get);
    output.textContent = zodiac_flower ? `Your zodiac flower is: ${zodiac_flower.name}` : 'No zodiac flower found for this date.';
    if (zodiac_flower) {
        flower_image.src = zodiac_flower.image;
        flower_image.alt = zodiac_flower.name;
        flower_description.textContent = zodiac_flower.description;
        play_zodiac_sound(zodiac_flower);
    } else {
        flower_image.src = '';
        flower_image.alt = '';
        flower_description.textContent = 'No zodiac flower found for this date.';
    }
    /* I use the vs code AI to show me how to show my functions images and descriptions on my HTML and then I also use it to fill in the info to show my outputs */
});

console.log(get_zodiac_flower(12, 25)); // Output: Pansy
console.log(get_zodiac_flower(1, 15)); // Output: Pansy

zodiac_signs.forEach(zodiac_sign => {
    const button = document.createElement('button');

    button.textContent = zodiac_sign.name;
    button.classList.add('zodiac-button');

    /* I used ai to understand how to make my buttons look better with css */
    button.classList.add('button');

    button.addEventListener('click', () => {
        show_result(zodiac_sign);
    });

    sign_display.appendChild(button);
});

const all_sounds = [];
for (const zodiac_sign of zodiac_signs) {
    const audio = new Audio(zodiac_sign.sound);

    zodiac_sign.audio = audio;
    all_sounds.push(audio);
}

function stop_all_sounds() {
    for (const audio of all_sounds) {
        audio.pause();
        audio.currentTime = 0;
    }
    /* I used vs code AI to show me how to stop all sounds. */
}

function play_zodiac_sound(zodiac_flower) {
    stop_all_sounds();
    zodiac_flower.audio.play();
}
help_button.addEventListener('click', function() {
    help_screen.hidden = false;
});

close_help.addEventListener('click', function() {
    help_screen.hidden = true;
});
/* I used vs code AI to show me how to make a help button and close button for my help screen. */