// Vegetable Dictionary
// Same data as Android app with 20 vegetables + synonyms

const VEGETABLES = [
    {
        name: "tomato",
        shortCode: "TM",
        synonyms: ["tomatoes", "tamatar", "thakkali"]
    },
    {
        name: "onion",
        shortCode: "ON",
        synonyms: ["onions", "vengayam", "pyaz", "ulli"]
    },
    {
        name: "potato",
        shortCode: "PT",
        synonyms: ["potatoes", "urulai", "aloo", "urulaikizhangu"]
    },
    {
        name: "carrot",
        shortCode: "CR",
        synonyms: ["carrots", "gajar", "carrot"]
    },
    {
        name: "cabbage",
        shortCode: "CB",
        synonyms: ["muttaikose", "bandh gobi", "patta gobi"]
    },
    {
        name: "cauliflower",
        shortCode: "CF",
        synonyms: ["gobi", "phool gobi", "cauliflower"]
    },
    {
        name: "beans",
        shortCode: "BN",
        synonyms: ["green beans", "avarakkai", "french beans"]
    },
    {
        name: "brinjal",
        shortCode: "BR",
        synonyms: ["eggplant", "baingan", "kathirikkai", "aubergine"]
    },
    {
        name: "beetroot",
        shortCode: "BT",
        synonyms: ["beet", "chukandar", "beetroot"]
    },
    {
        name: "cucumber",
        shortCode: "CU",
        synonyms: ["vellarikkai", "kheera", "kakdi"]
    },
    {
        name: "drumstick",
        shortCode: "DR",
        synonyms: ["murungakkai", "sahjan", "moringa"]
    },
    {
        name: "ladyfinger",
        shortCode: "LF",
        synonyms: ["okra", "vendakkai", "bhindi"]
    },
    {
        name: "capsicum",
        shortCode: "CP",
        synonyms: ["bell pepper", "shimla mirch", "kudai milagai"]
    },
    {
        name: "pumpkin",
        shortCode: "PU",
        synonyms: ["poosanikai", "kaddu", "mathanga"]
    },
    {
        name: "radish",
        shortCode: "RD",
        synonyms: ["mooli", "mullangi", "muli"]
    },
    {
        name: "spinach",
        shortCode: "SP",
        synonyms: ["keerai", "palak", "spinach"]
    },
    {
        name: "coriander",
        shortCode: "CO",
        synonyms: ["cilantro", "kothamalli", "dhaniya", "kothmir"]
    },
    {
        name: "ginger",
        shortCode: "GI",
        synonyms: ["inji", "adrak", "allam"]
    },
    {
        name: "garlic",
        shortCode: "GA",
        synonyms: ["poondu", "lehsun", "vellulli"]
    },
    {
        name: "green chilli",
        shortCode: "GC",
        synonyms: ["chilli", "mirchi", "milagai", "chili", "green chili"]
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VEGETABLES };
}
