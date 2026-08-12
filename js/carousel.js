// Array storage class
let carouselArr = [];

// Class Carousel
class Carousel {

    constructor(Image, Title, Url){
        this.Image = Image;
        this.Title = Title;
        this.Url = Url;
    }

    static Start(arr){
        if(arr){

            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next();

                Carousel._interval = setInterval(function(){
                    Carousel.Next();
                }, 2000);
            }

        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next(){

        let item = carouselArr[Carousel._sequence];

        // Atualiza a imagem
        document.getElementById("carousel").style.backgroundImage =
            "url('" + item.Image + "')";

        // Atualiza o título
        document.getElementById("carousel-title").innerHTML =
            "<a href='" + item.Url + "'>" + item.Title + "</a>";

        Carousel._sequence++;

        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }
    } static Previous () {
       Carousel._sequence--;
       
       if (Carousel._sequence < 0){
        Carousel._sequence = 0;
       }
    }
}