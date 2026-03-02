import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PhotoboothStrip {
    title: string;
    dateLabel: string;
    timestamp: Time;
    photos: Array<PhotoSlot>;
}
export interface SiteMetadata {
    anniversaryDate: string;
    heroSubtitle: string;
    coupleNames: string;
}
export type Time = bigint;
export interface LoveLetter {
    title: string;
    signature: string;
    body: string;
}
export interface PhotoSlot {
    caption: string;
    photo?: ExternalBlob;
}
export interface backendInterface {
    addPhotoboothStrip(strip: PhotoboothStrip): Promise<void>;
    deletePhotoboothStrip(index: bigint): Promise<void>;
    getAllPhotoboothStrips(): Promise<Array<PhotoboothStrip>>;
    getLoveLetter(): Promise<LoveLetter>;
    getPhotoboothStrip(index: bigint): Promise<PhotoboothStrip>;
    getSiteMetadata(): Promise<SiteMetadata>;
    updateLoveLetter(newLetter: LoveLetter): Promise<void>;
    updatePhotoSlot(stripIndex: bigint, photoIndex: bigint, newSlot: PhotoSlot): Promise<void>;
    updatePhotoboothStrip(index: bigint, newStrip: PhotoboothStrip): Promise<void>;
    updateSiteMetadata(newMetadata: SiteMetadata): Promise<void>;
}
