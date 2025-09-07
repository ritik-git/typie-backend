"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getToneDescription = getToneDescription;
exports.getMultipleToneDescriptions = getMultipleToneDescriptions;
exports.combineToneDescriptions = combineToneDescriptions;
exports.getAvailableTones = getAvailableTones;
exports.getAllTones = getAllTones;
const tones_json_1 = __importDefault(require("../data/tones.json"));
const tones = tones_json_1.default;
function getToneDescription(tone) {
    return tones[tone] || null;
}
function getMultipleToneDescriptions(toneArray) {
    return toneArray
        .map(tone => getToneDescription(tone))
        .filter((description) => description !== null);
}
function combineToneDescriptions(toneArray) {
    const descriptions = getMultipleToneDescriptions(toneArray);
    if (descriptions.length === 0) {
        return '';
    }
    if (descriptions.length === 1) {
        return descriptions[0];
    }
    return `Write in a tone that combines the following characteristics: ${descriptions.join(' ')}`;
}
function getAvailableTones() {
    return Object.keys(tones);
}
function getAllTones() {
    return { ...tones };
}
//# sourceMappingURL=tones.js.map