import mongoose, { Schema, Document } from 'mongoose';

export interface GeneratedFiles {
  [filename: string]: string;
}

export interface ExtensionDocument extends Document {
  prompt: string;
  name: string;
  files: GeneratedFiles;
  zipPath: string;
  status: 'READY' | 'FAILED' | 'BUILDING';
  createdAt: Date;
  updatedAt: Date;
}

const ExtensionSchema = new Schema<ExtensionDocument>(
  {
    prompt: { type: String, required: true },
    name: { type: String, required: true },
    files: { type: Schema.Types.Mixed, required: true },
    zipPath: { type: String, required: true },
    status: { type: String, enum: ['READY', 'FAILED', 'BUILDING'], default: 'BUILDING' },
  },
  { timestamps: true }
);

export default mongoose.model<ExtensionDocument>('Extension', ExtensionSchema);
