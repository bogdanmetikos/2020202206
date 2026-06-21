import axios from "axios";
import { ToyModel } from "../models/toy.model";
import { SearchModel } from "../models/search.model";

export class ToyService {
    static async getToys() {
        return await axios.get<ToyModel[]>('./toys.json')
    }

    static async getToyById(id: number) {
        const rsp = await axios.get<ToyModel[]>('./toys.json')
        const toy = rsp.data.find(t => t.toyId == id)
        if (!toy)
            throw new Error('TOY_NOT_FOUND')
        return toy
    }

    static filter(toys: ToyModel[], s: SearchModel): ToyModel[] {
        return toys
            .filter(t => s.name == '' || t.name.toLowerCase().includes(s.name.toLowerCase()))
            .filter(t => s.description == '' || t.description.toLowerCase().includes(s.description.toLowerCase()))
            .filter(t => s.type == 'all' || t.type == s.type)
            .filter(t => s.ageGroup == 'all' || t.ageGroup == s.ageGroup)
            .filter(t => s.targetGroup == 'all' || t.targetGroup == s.targetGroup)
            .filter(t => s.productionDate == '' || t.productionDate >= s.productionDate)
            .filter(t => s.maxPrice == '' || t.price <= Number(s.maxPrice))
            .filter(t => s.review == '' || t.reviews.some(r => r.text.toLowerCase().includes(s.review.toLowerCase())))
    }
}
