

export class MyLocalStorage{


    public static setItem(itemName:string,item:string){
        localStorage.setItem(itemName,item)
    }
    public static getItem(itemName:string):any{
        return localStorage.getItem(itemName)
        
    }

    public static removeItem(itemName:string){
        localStorage.removeItem(itemName)
    }
}