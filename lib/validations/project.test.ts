import { describe, expect, it } from "vitest"

import { createProjectSchema } from "./project"

describe("createProjectSchema", () => {
  it("accepts a valid project title", () => {
    const result = createProjectSchema.safeParse({ title: "Platform" })
    expect(result.success).toBe(true)
  })

  it("rejects an empty title", () => {
    const result = createProjectSchema.safeParse({ title: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe("Issue title is required")
    }
  })

  it("rejects long titles", () => {
    const result = createProjectSchema.safeParse({ title: "a".repeat(101) })
    expect(result.success).toBe(false)
  })

  it("makes description optional", () => {
    const result = createProjectSchema.safeParse({ title: "Platform" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.description).toBeUndefined()
    }
  })
})
