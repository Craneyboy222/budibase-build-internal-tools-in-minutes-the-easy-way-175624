import fs from 'fs';
import path from 'path';

export const readFile = (filePath) => {
  return fs.promises.readFile(path.resolve(filePath), 'utf-8');
};

export const writeFile = (filePath, data) => {
  return fs.promises.writeFile(path.resolve(filePath), data, 'utf-8');
};

export const deleteFile = (filePath) => {
  return fs.promises.unlink(path.resolve(filePath));
};