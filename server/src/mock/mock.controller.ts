import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Put,
  Req,
  Res,
} from "@nestjs/common";
import { Request, Response } from "express";
import { parseMockPath } from "./utils/mock-path.util";
import { MockService } from "./mock.service";
import { weakEtag } from "./utils/etag.util";

@Controller("api/v1")
export class MockController {
  constructor(private readonly mockService: MockService) {}

  private parseQueryInt(
    value: unknown,
    fallback: number,
    min: number,
    max: number,
  ): number {
    if (value === undefined || value === "") {
      return fallback;
    }
    const n = Number(value);
    if (!Number.isFinite(n) || !Number.isInteger(n)) {
      throw new BadRequestException("limit and offset must be integers");
    }
    return Math.min(max, Math.max(min, n));
  }

  private relativePath(req: Request): string {
    const url = req.originalUrl.split("?")[0] ?? req.path;
    const marker = "/api/v1/";
    const idx = url.indexOf(marker);
    if (idx === -1) {
      return "";
    }
    return url.slice(idx + marker.length);
  }

  @Get("*path")
  get(@Req() req: Request, @Res() res: Response) {
    const relative = this.relativePath(req);
    if (!relative) {
      res.status(HttpStatus.NOT_FOUND).json({ error: { message: "Specify a dataset and resource" } });
      return;
    }
    if (relative === "cross-links") {
      const payload = this.mockService.getRootLinks();
      const etag = weakEtag(payload);
      res.setHeader("ETag", etag);
      if (req.headers["if-none-match"] === etag) {
        res.status(HttpStatus.NOT_MODIFIED).end();
        return;
      }
      res.status(HttpStatus.OK).json(payload);
      return;
    }

    const segments = relative.split("/").filter(Boolean);
    if (segments.length === 1) {
      const dataset = segments[0]!;
      const payload = this.mockService.listResources(dataset);
      res.status(HttpStatus.OK).json(payload);
      return;
    }

    const route = parseMockPath(relative);
    const hasPage = req.query.limit !== undefined || req.query.offset !== undefined;
    const page = route.id || !hasPage
      ? undefined
      : {
          limit: this.parseQueryInt(req.query.limit, 50, 1, 200),
          offset: this.parseQueryInt(req.query.offset, 0, 0, 100000),
        };
    const payload = this.mockService.getDataset(route.dataset, route.resource, route.id, page);
    const etag = weakEtag(payload);
    res.setHeader("ETag", etag);
    if (req.headers["if-none-match"] === etag) {
      res.status(HttpStatus.NOT_MODIFIED).end();
      return;
    }
    res.status(HttpStatus.OK).json(payload);
  }

  @Post("*path")
  @HttpCode(HttpStatus.CREATED)
  post(@Req() req: Request, @Body() body: Record<string, unknown>) {
    const route = parseMockPath(this.relativePath(req));
    if (route.id) {
      throw new BadRequestException("Use PUT/PATCH on item routes");
    }
    return this.mockService.create(route.dataset, route.resource, body);
  }

  @Put("*path")
  put(@Req() req: Request, @Body() body: Record<string, unknown>) {
    const route = parseMockPath(this.relativePath(req));
    if (!route.id) {
      throw new BadRequestException("PUT requires /{dataset}/{resource}/{id}");
    }
    return this.mockService.replace(route.dataset, route.resource, route.id, body);
  }

  @Patch("*path")
  patch(@Req() req: Request, @Body() body: Record<string, unknown>) {
    const route = parseMockPath(this.relativePath(req));
    if (!route.id) {
      throw new BadRequestException("PATCH requires /{dataset}/{resource}/{id}");
    }
    return this.mockService.patch(route.dataset, route.resource, route.id, body);
  }

  @Delete("*path")
  @HttpCode(HttpStatus.OK)
  delete(@Req() req: Request) {
    const route = parseMockPath(this.relativePath(req));
    if (route.id) {
      return this.mockService.remove(route.dataset, route.resource, route.id);
    }
    return this.mockService.resetResource(route.dataset, route.resource);
  }
}