import { z } from "zod";

const createProductSchema = z.object({
  name: z.string().min(1).max(150),
  price: z.coerce.number().positive(),
  description: z.string().min(1).max(200),
  countInStock: z.coerce.number().int().nonnegative(),
  discount: z
    .object({
      percentage: z.coerce.number().min(0).max(100).default(0),
      isActive: z.boolean().default(false),
    })
    .default({ percentage: 0, isActive: false }),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/),
  color: z.string().min(1).max(30),
  isVisible: z.boolean().default(true),
  images: z.array(
    z.object({
      url: z.url(),
      publicId: z.string().min(1),
    }),
  ),
});

const updateProductSchema = createProductSchema.partial();

export { createProductSchema, updateProductSchema };
