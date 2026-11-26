
import Joi from 'joi';

// Validasi ketika menambahkan catatan
export const notePayloadSchema = Joi.object({
  title: Joi.string().required().max(50),
  body: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
});

// Validasi query pencarian catatan
export const noteQuerySchema = Joi.object({
  title: Joi.string().empty(''),
});

// Validasi ketika memperbarui catatan
export const noteUpdatePayloadSchema = Joi.object({
  title: Joi.string().required().max(50),
  body: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
});
