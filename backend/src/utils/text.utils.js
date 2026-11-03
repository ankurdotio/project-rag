import { PDFParse } from 'pdf-parse';
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";



/**
 * @name extractTextFromPDF
 * @description Extracts text content from a PDF file buffer.
 * @param {Buffer} fileBuffer - The PDF file buffer to extract text from.
 * @returns {Promise<string>} The extracted text content.
 */
export const extractTextFromPDF = async (fileBuffer) => {
    const parser = new PDFParse({ data: fileBuffer });
    const result = await parser.getText();
    parser.destroy();
    return result.text;
}


/**
 * @name splitTextIntoChunks
 * @description Splits a given text into smaller chunks using RecursiveCharacterTextSplitter.
 * @param {string} text - The text to split into chunks.
 * @param {number} chunkSize - The size of each chunk.
 * @param {number} chunkOverlap - The overlap between chunks.
 * @returns {Promise<string[]>} The array of text chunks.
 */
export const splitTextIntoChunks = async (text, chunkSize, chunkOverlap) => {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize,
        chunkOverlap,
    });
    const chunks = await splitter.splitText(text);
    return chunks;
}