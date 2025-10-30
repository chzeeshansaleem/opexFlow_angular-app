import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiBadRequestResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { TagsService } from './tags.service';
import { TagsEntity } from './tags.entity';
import { CreateTagsDto } from './dto/create-tags.dto';
import { UpdateTagsDto } from './dto/update-tags.dto';
import { TagsResponseDto } from './dto/tags-response.dto';

@ApiTags('Tags')
@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new tag' })
  @ApiCreatedResponse({
    description: 'Tag created successfully',
    type: TagsResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Tag name already exists' })
  async create(@Body() createDto: CreateTagsDto): Promise<TagsEntity> {
    return this.tagsService.create(createDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple tags in bulk' })
  @ApiCreatedResponse({
    description: 'Tags created successfully',
    type: [TagsResponseDto],
  })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  async bulkCreate(@Body() createDtos: CreateTagsDto[]): Promise<TagsEntity[]> {
    return this.tagsService.bulkCreate(createDtos);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tags with optional filters' })
  @ApiQuery({
    name: 'status',
    description: 'Filter by tag status',
    required: false,
    enum: ['active', 'pending', 'deleted'],
  })
  @ApiQuery({
    name: 'search',
    description: 'Search tags by name',
    required: false,
    type: String,
  })
  @ApiQuery({
    name: 'limit',
    description: 'Number of tags to return',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'offset',
    description: 'Number of tags to skip',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'sortBy',
    description: 'Field to sort by',
    required: false,
    enum: ['name', 'status', 'createdAt', 'updatedAt'],
  })
  @ApiQuery({
    name: 'sortOrder',
    description: 'Sort order',
    required: false,
    enum: ['ASC', 'DESC'],
  })
  @ApiOkResponse({
    description: 'List of tags',
    schema: {
      type: 'object',
      properties: {
        tags: {
          type: 'array',
          items: { $ref: '#/components/schemas/TagsResponseDto' },
        },
        total: { type: 'number' },
      },
    },
  })
  async findAll(
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'ASC' | 'DESC',
  ) {
    return this.tagsService.findAll({
      status,
      search,
      limit,
      offset,
      sortBy,
      sortOrder,
    });
  }

  @Get('active')
  @ApiOperation({ summary: 'Get all active tags' })
  @ApiOkResponse({
    description: 'List of active tags',
    type: [TagsResponseDto],
  })
  async findActiveTags(): Promise<TagsEntity[]> {
    return this.tagsService.findActiveTags();
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get tag statistics' })
  @ApiOkResponse({
    description: 'Tag statistics',
    schema: {
      type: 'object',
      properties: {
        total: { type: 'number' },
        active: { type: 'number' },
        pending: { type: 'number' },
        deleted: { type: 'number' },
      },
    },
  })
  async getStatistics() {
    return this.tagsService.getStatistics();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search tags by name pattern' })
  @ApiQuery({
    name: 'pattern',
    description: 'Name pattern to search for',
    required: true,
    type: String,
  })
  @ApiOkResponse({
    description: 'List of matching tags',
    type: [TagsResponseDto],
  })
  async searchByName(@Query('pattern') pattern: string): Promise<TagsEntity[]> {
    return this.tagsService.findByNamePattern(pattern);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get tag by ID' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({
    description: 'Tag found',
    type: TagsResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  async findOne(@Param('id') id: string): Promise<TagsEntity> {
    return this.tagsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a tag' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({
    description: 'Tag updated successfully',
    type: TagsResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateTagsDto,
  ): Promise<TagsEntity> {
    return this.tagsService.update(+id, updateDto);
  }

  @Patch(':id/activate')
  @ApiOperation({ summary: 'Activate a tag' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({
    description: 'Tag activated successfully',
    type: TagsResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  async activate(@Param('id') id: string): Promise<TagsEntity> {
    return this.tagsService.activate(+id);
  }

  @Patch(':id/pending')
  @ApiOperation({ summary: 'Set tag status to pending' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({
    description: 'Tag status set to pending',
    type: TagsResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  async setPending(@Param('id') id: string): Promise<TagsEntity> {
    return this.tagsService.setPending(+id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a tag (soft delete)' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({
    description: 'Tag deleted successfully',
    type: TagsResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  async remove(@Param('id') id: string): Promise<TagsEntity> {
    return this.tagsService.remove(+id);
  }

  @Delete(':id/hard')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Hard delete a tag from database' })
  @ApiParam({ name: 'id', description: 'Tag ID', type: 'integer' })
  @ApiOkResponse({ description: 'Tag hard deleted successfully' })
  @ApiNotFoundResponse({ description: 'Tag not found' })
  async hardDelete(@Param('id') id: string): Promise<void> {
    return this.tagsService.hardDelete(+id);
  }

  @Post('bulk-ids')
  @ApiOperation({ summary: 'Get tags by multiple IDs' })
  @ApiOkResponse({
    description: 'List of tags found',
    type: [TagsResponseDto],
  })
  async findByIds(@Body() ids: number[]): Promise<TagsEntity[]> {
    return this.tagsService.findByIds(ids);
  }
} 