import tool from "../src";
import { readFile } from 'node:fs/promises';

const buffer = await readFile('C:/Users/24532/Desktop/2d221045f0a78bf02101336bc5956f74.jpg');
const file = new File([buffer], 'test.png', { type: 'image/jpag' });

const result = await tool.request.upload({
    file,
    name: 'file',
    formData: {
        groupCode: 'test01',
    }
});