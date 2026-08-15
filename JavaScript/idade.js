function tocheck(){
    var date = new Date();
    var year = date.getFullYear();
    var fyear = document.getElementById(`txtyear`);
    var res = document.querySelector(`div#res`);

    if (fyear.value.length == 0 || Number(fyear.value) > year){
        alert(`[ERROR] Check the data and try again.`)
    }else{
       var fsex = document.getElementsByName(`radsex`);
       var age = year - Number(fyear.value);
       var gender ='';
       var img = document.createElement('img');

       img.setAttribute('id', 'photo');

       if (fsex[0].checked){
        gender ='Man';
        }else if (fsex[1].checked){
        gender= 'Woman'
       }

        if (age >= 0 && age < 5){
            // baby
           if (gender == 'Man'){ img.setAttribute('src', '../imagem/Bebe-M.png')
           }else{img.setAttribute('src', '../imagem/Bebe-F.png')}
        }else if (age >= 5 && age < 10){
            // child
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/criança-M1.png')
            }else{img.setAttribute('src', '../imagem/criança-F1.png')}
        }else if (age >= 10 && age < 15){
            // pre-adolescent
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/criança-M.png')
            }else{img.setAttribute('src', '../imagem/criança-F.png')}
        }else if (age >= 15 && age < 18){
            // Adolescent
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/Adolecente-M.png')
            }else{img.setAttribute('src', '../imagem/Adolecente.png')}
        }else if (age >= 18 && age < 30){
            // young/adult
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/JovemAdulta-M.png')
            }else{img.setAttribute('src', '../imagem/JovemAdulta_F.png')}
        }else if (age >= 30 && age < 50){
            // adult
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/Adulto-M.png')
            }else{img.setAttribute('src', '../imagem/Adulto-F.png')}
        }else if (age >= 50 && age < 70){
            // Middle age
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/MeiaIdade-M.png')
            }else{img.setAttribute('src', '../imagem/MeiaIdade-F.png')}
        }else{
            // Elderly
            if (gender == 'Man'){ img.setAttribute('src', '../imagem/idoso-M.png')
            }else{img.setAttribute('src', '../imagem/idoso-F.png')}
        }

       
        res.innerHTML = `We detected a ${gender} with ${age} years old`
        res.appendChild(img)
    }
}