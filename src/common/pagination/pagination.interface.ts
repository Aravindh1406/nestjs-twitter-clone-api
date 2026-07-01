export interface paginated<T>{
    data:T[],
    meta:{
        totalPages:number,
        currentPage:number,
        totalItems:number,
        ItemsPerPage:number
    },
    links:{
        first:string,
        last:string,
        current:string,
        next:string,
        previous:string
    }
}