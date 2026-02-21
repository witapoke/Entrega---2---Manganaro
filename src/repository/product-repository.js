import BaseRepository from './base-repository.js'

export default class ProductRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  createProduct = async (productData) => {
    try {
      const newProduct = await this.dao.create(productData)
      return newProduct
    } catch (error) {
      throw new Error('Error al crear el producto')
    }
  }
}
