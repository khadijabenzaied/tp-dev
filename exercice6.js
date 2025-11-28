class Etudiant{
    constructor(nom,note){
        this.nom=nom;
        this.note=note;
    }
    getMention(){
        if(this.note>=16){
            console.log("tres bien");
        }
        else if(this.note>=14){
            console.log("bien");
        }
        else if(this.note>=14){
            console.log("bien");
        }
        else if(this.note>=10){
            console.log("passable");
        }
        else{
            console.log("echec");
        }
    }

}
const etud1=new Etudiant("sami",7);
const etud2=new Etudiant("khadija",13);
const etud3=new Etudiant("maryem",20);
etud1.getMention();
etud2.getMention();
etud3.getMention();