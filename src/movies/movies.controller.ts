import {
  Controller,
  Delete,
  Get,
  Post,
  Param,
  Body,
  Patch,
} from '@nestjs/common';
import { Movie } from './entities/Movie.entity';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  getAll(): Movie[] {
    return this.moviesService.getAll();
  }

  @Get(':id')
  getOne(@Param('id') id: number): Movie {
    const data = this.moviesService.getOne(id);
    if (data) {
      return data;
    } else {
      throw new Error('Movie not found');
    }
  }

  @Delete(':id')
  deleteOne(@Param('id') id: number) {
    return this.moviesService.deleteOne(id);
  }

  @Post()
  create(@Body() movieData: CreateMovieDto): void {
    return this.moviesService.create(movieData);
  }

  @Patch(':id')
  updateOne(@Param('id') id: number, @Body() movieData: Movie): void {
    return this.moviesService.updateOne(id, movieData);
  }
}
