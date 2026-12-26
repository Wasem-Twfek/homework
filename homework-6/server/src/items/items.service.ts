import { BadRequestException, Injectable } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import type { Item } from './item.interface'

function requiredText(input: Record<string, unknown>, field: string, limit: number): string {
  const value = input[field]
  if (typeof value !== 'string' || !value.trim()) {
    throw new BadRequestException(`${field} must be a non-empty string.`)
  }
  const trimmed = value.trim()
  if (trimmed.length > limit) {
    throw new BadRequestException(`${field} must contain at most ${limit} characters.`)
  }
  return trimmed
}

@Injectable()
export class ItemsService {
  private readonly items: Item[] = []

  findAll(): Item[] {
    return [...this.items]
  }

  create(input: unknown): Item {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      throw new BadRequestException('Request body must be a JSON object.')
    }

    const record = input as Record<string, unknown>
    const title = requiredText(record, 'title', 100)
    const subject = requiredText(record, 'subject', 80)
    const content = requiredText(record, 'content', 2000)

    // Generate the ID only after all fields have passed validation.
    const item: Item = {
      id: randomUUID(),
      title,
      subject,
      content,
      createdAt: new Date().toISOString(),
    }
    this.items.unshift(item)
    return item
  }
}
