import { APIRequestContext } from "@playwright/test";

interface DataProps {
  name: string;
  data: {
    color: string;
    capacity: string;
  };
}

export class RestfulApiDev {

  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getAllItems() {
    return await this.request.get(`/objects`);
  }

  async getItemById(id: string) {
    return await this.request.get(`/objects/${id}`);
  }

  async createNewItem(data: DataProps) {
    return await this.request.post(`/objects`, { data });
  }

  async updateById(id: string, data: DataProps) {
    return await this.request.put(`/objects/${id}`, { data });
  }

  async deleteById(id: string) {
    return await this.request.delete(`/objects/${id}`);
  }
}
