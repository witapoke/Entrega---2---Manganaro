import MongoDao from './mongo-dao.js'
import TicketModel from '../dao/models/ticketModel.js'

class TicketDao extends MongoDao {
  constructor(model) {
    super(model)
  }
}

export const ticketDao = new TicketDao(TicketModel)
