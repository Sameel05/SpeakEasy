let currentLanguage = "en";

const uiTranslations = {

    en: {

        subtitle:
            "Helping users communicate easily through speech and visual cues",

        needs:
            "Basic Needs",

        emotions:
            "Emotions",

        medical:
            "Medical",

        social:
            "Social",

        emergency:
            "🚨 EMERGENCY",

        output:
            "Select a phrase"
    },

    ml: {

        subtitle:
            "സംസാരിക്കാൻ ബുദ്ധിമുട്ടുള്ളവരെ ആശയവിനിമയത്തിൽ സഹായിക്കുന്നു",

        needs:
            "അടിസ്ഥാന ആവശ്യങ്ങൾ",

        emotions:
            "വികാരങ്ങൾ",

        medical:
            "വൈദ്യസഹായം",

        social:
            "സാമൂഹികം",

        emergency:
            "🚨 അടിയന്തര സഹായം",

        output:
            "ഒരു വാചകം തിരഞ്ഞെടുക്കുക"
    }
};

const phrases = {

    needs: [

        {
            icon: "💧",
            text: "I would like some water"
        },

        {
            icon: "🍔",
            text: "I am hungry"
        },

        {
            icon: "🚻",
            text: "I need to use the toilet"
        },

        {
            icon: "🛏️",
            text: "I want to rest"
        }

    ],

    emotions: [

        {
            icon: "😊",
            text: "I am happy"
        },

        {
            icon: "😔",
            text: "I am sad"
        },

        {
            icon: "😡",
            text: "I am angry"
        },

        {
            icon: "😰",
            text: "I am scared"
        }

    ],

    medical: [

        {
            icon: "🤕",
            text: "I am in pain"
        },

        {
            icon: "💊",
            text: "I need medicine"
        },

        {
            icon: "🩺",
            text: "I need a doctor"
        }

    ],

    social: [

        {
            icon: "👋",
            text: "Hello"
        },

        {
            icon: "🙏",
            text: "Thank you"
        },

        {
            icon: "❤️",
            text: "I love you"
        }

    ]
};

const translations = {

    "I would like some water":
        "എനിക്ക് വെള്ളം വേണം",

    "I am hungry":
        "എനിക്ക് വിശക്കുന്നു",

    "I need to use the toilet":
        "എനിക്ക് ശൗചാലയത്തിൽ പോകണം",

    "I want to rest":
        "എനിക്ക് വിശ്രമിക്കണം",

    "I am happy":
        "എനിക്ക് സന്തോഷമാണ്",

    "I am sad":
        "എനിക്ക് വിഷമമുണ്ട്",

    "I am angry":
        "എനിക്ക് ദേഷ്യമാണ്",

    "I am scared":
        "എനിക്ക് പേടിയുണ്ട്",

    "I am in pain":
        "എനിക്ക് വേദനയുണ്ട്",

    "I need medicine":
        "എനിക്ക് മരുന്ന് വേണം",

    "I need a doctor":
        "എനിക്ക് ഡോക്ടറെ വേണം",

    "Hello":
        "നമസ്കാരം",

    "Thank you":
        "നന്ദി",

    "I love you":
        "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",

    "I need immediate assistance.":
        "എനിക്ക് ഉടൻ സഹായം വേണം"
};

const aiSuggestions = {

    "I am sad": [

        "I need rest",

        "I want to talk",

        "Can someone stay with me"
    ],

    "I am in pain": [

        "Call a doctor",

        "I need medicine",

        "Please help me"
    ],

    "I am hungry": [

        "I would like food",

        "Can I have a snack",

        "I want water"
    ]
};

function setLanguage(lang) {

    currentLanguage = lang;

    document.getElementById("subtitle").innerHTML =
        uiTranslations[lang].subtitle;

    document.getElementById("needsBtn").innerHTML =
        uiTranslations[lang].needs;

    document.getElementById("emotionsBtn").innerHTML =
        uiTranslations[lang].emotions;

    document.getElementById("medicalBtn").innerHTML =
        uiTranslations[lang].medical;

    document.getElementById("socialBtn").innerHTML =
        uiTranslations[lang].social;

    document.getElementById("emergencyBtn").innerHTML =
        uiTranslations[lang].emergency;

    document.getElementById("output").innerHTML =
        uiTranslations[lang].output;

    document.getElementById("suggestions").innerHTML = "";

    showCategory("needs");
}

function showCategory(category) {

    let board =
        document.getElementById("phraseBoard");

    board.innerHTML = "";

    phrases[category].forEach(item => {

        let label = item.text;

        if (currentLanguage === "ml") {

            label =
                translations[item.text] ||
                item.text;
        }

        board.innerHTML += `

        <div class="card"
             onclick="speak('${item.text}')">

            <div class="emoji">

                ${item.icon}

            </div>

            <div class="label">

                ${label}

            </div>

        </div>

        `;
    });
}

function speak(text) {

    let displayText = text;
    let speechText = text;

    if (currentLanguage === "ml") {

        displayText =
            translations[text] || text;

        // Keep speech in English
        speechText = text;
    }

    document.getElementById("output")
        .innerHTML = displayText;

    speechSynthesis.cancel();

    let speech =
        new SpeechSynthesisUtterance(
            speechText
        );

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    speechSynthesis.speak(speech);

    showSuggestions(text);
}

function showSuggestions(text) {

    let box =
        document.getElementById(
            "suggestions"
        );

    box.innerHTML = "";

    if (aiSuggestions[text]) {

        aiSuggestions[text].forEach(
            suggestion => {

                let displaySuggestion =
                    suggestion;

                if (
                    currentLanguage === "ml" &&
                    translations[suggestion]
                ) {

                    displaySuggestion =
                        translations[suggestion];
                }

                box.innerHTML += `

                <button class="suggestion-btn"
                onclick="speak('${suggestion}')">

                    ${displaySuggestion}

                </button>

                `;
            });
    }
}

function emergencyAlert() {

    let text =
        "I need immediate assistance.";

    speak(text);
}

showCategory("needs");