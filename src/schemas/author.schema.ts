import z from "zod";

export const createAuthorSchema = z.object({
  name: z.string("Author name is required")
    .min(3, "Name cannot be less than 3 characters")
    .max(75, "Name cannot be more than 75 characters"),
  bio: z.string("Author bio is required")
    .min(10, "Author Bio cannot be less than 10 characters"),
  profilePic: z.object({
    publicId: z.string("Public Id of the author pp"),
    url: z.string("URL of author pp")
  })
});

export const updateAuthorSchema = z.object({
  name: z.string("name of the author")
    .min(3, "Name cannot be less than 3 characters")
    .max(75, "Name cannot be more than 75 characters")
    .optional(),
  bio: z.string("Bio of the author")
    .min(10, "Author Bio cannot be less than 10 characters")
    .optional(),
  profilePic: z.object({
    publicId: z.string("Public Id of the author pp"),
    url: z.string("URL of author pp")
      .optional()
  })
})

export type CreateAuthorInput = z.infer<typeof createAuthorSchema>
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>
