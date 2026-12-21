import { BadRequestException, Injectable } from '@nestjs/common'
import type { CreateItemDto } from './dto/create-item.dto'
import type { Item } from './item.interface'
@Injectable()
export class ItemsService {
 private readonly items: Item[] = []
 findAll(): Item[] { return [...this.items] }
 create(input: CreateItemDto): Item {
  const title = typeof input?.title === 'string' ? input.title.trim() : ''
  const subject = typeof input?.subject === 'string' ? input.subject.trim() : ''
  const content = typeof input?.content === 'string' ? input.content.trim() : ''
  if (!title || !subject || !content) throw new BadRequestException('Title, subject, and content must be non-empty strings.')
  if (title.length > 100 || subject.length > 80 || content.length > 2000) throw new BadRequestException('Title, subject, or content exceeds the allowed length.')
  const item: Item = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, title, subject, content, createdAt: new Date().toISOString() }
  this.items.unshift(item)
  return item
 }
}
