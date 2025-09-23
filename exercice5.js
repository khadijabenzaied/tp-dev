const livre={
    titre:"le petit prince",
    auteur:"antoine de saint-exupery",
    annee:1943,
    getinfo : function(){
    console.log("titre:", this.titre,"auteur:", this.auteur,"annee:",this.annee );
}
    }

livre.getinfo();