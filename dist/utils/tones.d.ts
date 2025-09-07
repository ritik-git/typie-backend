interface TonesData {
    [key: string]: string;
}
export declare function getToneDescription(tone: string): string | null;
export declare function getMultipleToneDescriptions(toneArray: string[]): string[];
export declare function combineToneDescriptions(toneArray: string[]): string;
export declare function getAvailableTones(): string[];
export declare function getAllTones(): TonesData;
export {};
//# sourceMappingURL=tones.d.ts.map