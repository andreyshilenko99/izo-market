import axios from "axios";

const client = axios.create({
  baseURL: "http://127.0.0.1:8000/",
  json: true,
});

export default {
  async execute(method, resourse, data) {
    let reqObj = {
      method,
      url: resourse,
      data,
    };

    reqObj["headers"] = {
      "Access-Control-Allow-Origin": "*",
      Accept: "application/json",
      "Content-Type": "application/json",
    };

    return client(reqObj).then(
      (req) => {
        return req.data;
      },
      (err) => {
        console.error(err);
      }
    );
  },
  async getAllCategories() {
    return await this.execute("GET", "categories");
  },
  async getCategory(id) {
    return await this.execute("GET", "categories/" + id);
  },
  async getAllItems() {
    return await this.execute("GET", "items/");
  },
  async getItemsByCategory(id) {
    return await this.execute("GET", "/items_by_category" + id);
  },
};
