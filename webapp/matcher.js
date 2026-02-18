// Vegetable Matching Logic
// Same fuzzy matching algorithm as Android app

class VegetableMatcher {
    constructor(vegetables) {
        this.vegetables = vegetables;
    }

    // Find best match for spoken text
    findBestMatch(spokenText) {
        const cleanedText = spokenText.toLowerCase().trim();
        const words = cleanedText.split(/\s+/).filter(w => w.length > 0);

        let bestMatch = null;
        let bestScore = 0;

        for (const vegetable of this.vegetables) {
            const score = this.calculateMatchScore(vegetable, cleanedText, words);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = vegetable;
            }
        }

        // Return match result based on score
        if (bestScore >= 0.8) {
            return {
                type: 'exact',
                vegetable: bestMatch,
                confidence: bestScore
            };
        } else if (bestScore >= 0.5) {
            return {
                type: 'fuzzy',
                vegetable: bestMatch,
                confidence: bestScore
            };
        } else {
            // Find partial matches for multiple options
            const partialMatches = this.findPartialMatches(cleanedText, words);
            if (partialMatches.length > 0) {
                return {
                    type: 'multiple',
                    vegetables: partialMatches
                };
            } else {
                return {
                    type: 'no_match',
                    text: spokenText
                };
            }
        }
    }

    // Calculate match score for a vegetable
    calculateMatchScore(vegetable, fullText, words) {
        const vegetableName = vegetable.name.toLowerCase();
        const allNames = [vegetableName, ...vegetable.synonyms.map(s => s.toLowerCase())];

        let maxScore = 0;

        for (const name of allNames) {
            // Exact match
            if (fullText === name) {
                return 1.0;
            }

            // Full text contains vegetable name
            if (fullText.includes(name)) {
                maxScore = Math.max(maxScore, 0.9);
            }

            // Check individual words
            for (const word of words) {
                // Word exactly matches
                if (word === name) {
                    maxScore = Math.max(maxScore, 0.85);
                }

                // Word starts with vegetable name (or vice versa)
                if (word.length >= 3 && name.startsWith(word)) {
                    maxScore = Math.max(maxScore, 0.75);
                }
                if (name.length >= 3 && word.startsWith(name)) {
                    maxScore = Math.max(maxScore, 0.75);
                }

                // Fuzzy match using Levenshtein distance
                if (word.length >= 3) {
                    const similarity = this.calculateLevenshteinSimilarity(word, name);
                    if (similarity > 0.8) {
                        maxScore = Math.max(maxScore, 0.7);
                    }
                }
            }
        }

        return maxScore;
    }

    // Find partial matches for multiple options
    findPartialMatches(fullText, words) {
        const matches = [];

        for (const vegetable of this.vegetables) {
            const score = this.calculateMatchScore(vegetable, fullText, words);
            if (score >= 0.3 && score < 0.5) {
                matches.push({ vegetable, score });
            }
        }

        // Sort by score and return top 5
        matches.sort((a, b) => b.score - a.score);
        return matches.slice(0, 5).map(m => m.vegetable);
    }

    // Calculate Levenshtein similarity (0-1)
    calculateLevenshteinSimilarity(s1, s2) {
        const longer = s1.length > s2.length ? s1 : s2;
        const shorter = s1.length > s2.length ? s2 : s1;

        const longerLength = longer.length;
        if (longerLength === 0) return 1.0;

        const distance = this.levenshteinDistance(longer, shorter);
        return (longerLength - distance) / longerLength;
    }

    // Levenshtein distance algorithm
    levenshteinDistance(s1, s2) {
        const costs = new Array(s2.length + 1);

        for (let i = 0; i <= s2.length; i++) {
            costs[i] = i;
        }

        for (let i = 1; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 1; j <= s2.length; j++) {
                if (s1[i - 1] === s2[j - 1]) {
                    costs[j] = costs[j - 1];
                } else {
                    costs[j] = Math.min(costs[j - 1], costs[j], lastValue) + 1;
                }
                lastValue = costs[j];
            }
            costs[0] = i;
        }

        return costs[s2.length];
    }
}

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VegetableMatcher };
}
