import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({});

// Inisialisasi model AI
const geminiModels = {
    text: "gemini-2.5-flash-lite",
    image: "gemini-2.5-flash",
    audio: "gemini-2.5-flash-lite",
    document: "gemini-2.5-flash-lite"
}

// Inisialisasi aplikasi back-end/server
app.use(cors());
app.use(express.json());

// Inisialisasi route
//
// 1. Endpoint untuk Teks
//
app.post('/generate-text', async (req, res) => {
    const { message } = req?.body || {};

    if (!message || typeof message !== 'string') {
        res.status(400).json({ message: "Pesan tidak ada atau formatnya tidak sesuai" });
        return;
    }

    try {
        const response = await ai.models.generateContent({
            contents: message,
            model: geminiModels.text
        });

        res.status(200).json({
            reply: response.text
        });
    } catch (error) {
        console.error("Error generating text:", error);
        res.status(500).json({ message: "Terjadi kesalahan saat memproses permintaan." });
    }
});


app.post('/generate-image', upload.single('image'), async (req, res) => {
    const { message } = req?.body || {};
    const { file } = req;

    if (!file || !message) {
        res.status(400).json({ message: "Pesan dan file gambar harus disertakan" });
        return;
    }

    try {
        const response = await ai.models.generateContent({
            contents: [
                message,
                {
                    type: "image",
                    mime: file.mimetype,
                    data: file.buffer,
                },
            ],
            model: geminiModels.image,
        });

        res.status(200).json({
            reply: response.text,
        });
    } catch (error) {
        console.error("Error generating image content:", error);
        res.status(500).json({ message: "Terjadi kesalahan saat memproses gambar." });
    }
});


app.post('/generate-audio', upload.single('audio'), async (req, res) => {
    const { message } = req?.body || {};
    const { file } = req;

    if (!file || !message) {
        res.status(400).json({ message: "Pesan dan file audio harus disertakan" });
        return;
    }

    try {
        const response = await ai.models.generateContent({
            contents: [
                message,
                {
                    type: "audio",
                    mime: file.mimetype,
                    data: file.buffer,
                },
            ],
            model: geminiModels.audio,
        });

        res.status(200).json({
            reply: response.text,
        });
    } catch (error) {
        console.error("Error generating audio content:", error);
        res.status(500).json({ message: "Terjadi kesalahan saat memproses audio." });
    }
});


app.post('/generate-document', upload.single('document'), async (req, res) => {
    const { message } = req?.body || {};
    const { file } = req;

    if (!file || !message) {
        res.status(400).json({ message: "Pesan dan file dokumen harus disertakan" });
        return;
    }

    try {
        const response = await ai.models.generateContent({
            contents: [
                message,
                {
                    type: "document",
                    mime: file.mimetype,
                    data: file.buffer,
                },
            ],
            model: geminiModels.document,
        });

        res.status(200).json({
            reply: response.text,
        });
    } catch (error) {
        console.error("Error generating document content:", error);
        res.status(500).json({ message: "Terjadi kesalahan saat memproses dokumen." });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});