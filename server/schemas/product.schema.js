import { z } from "zod";

const productSchema = z.object({
  name: z.string().min(1).max(150),
  price: z.coerce.number().positive(),
  description: z.string().min(1).max(200),
  countInStock: z.coerce.number().int().nonnegative(),
  discount: z.object({
    percentage: z.coerce.number().min(0).max(100),
    isActive: z.boolean(),
  }),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/),
  color: z.string().min(1).max(30),
  isVisible: z.boolean(),
});

const createProductSchema = productSchema.extend({
  discount: z
    .object({
      percentage: z.coerce.number().min(0).max(100).default(0),
      isActive: z.stringbool().default(false),
    })
    .default({ percentage: 0, isActive: false }),
  isVisible: z.stringbool().default(true),
});

const updateProductSchema = productSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field should be provided!",
  });

const quickUpdateProductSchema = z
  .object({
    price: z.coerce.number().positive(),
    countInStock: z.coerce.number().int().nonnegative(),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field should be provided!",
  });
export { createProductSchema, updateProductSchema, quickUpdateProductSchema };
