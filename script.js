class ttrsName
{
    constructor(name,speed)
    {
        this.name=name
        this.speed=speed
    }
}


var objs1=new ttrsName("Captain Greenwald (Vir)",0.96)
document.write("TTRS name is " + objs1.name+"<br>")
document.write("TTRS speed is " + objs1.speed+"<br><hr>")

//ttrsName=Parent class, ttrsFriendName=Child class
class ttrsFriendName extends ttrsName 
{

}
var objs1=new ttrsFriendName("Hank Nash (My Friend)",2.09)
document.write("TTRS name is " + objs1.name+"<br>")
document.write("TTRS speed is " + objs1.speed+"<br><hr>")

class ttrsName2
{
    static disp()
    {
       var objs2 = document.write("TTRS name is Red Hunter and his speed is 2.09")
    }
    objs2.disp()
}