import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

class App extends Component{
  
  constructor(props){
    super(props);
    this.state = {
      numeroCronometro: 0,
      textoIniciar: 'INICIAR',
      ultimoTempo: null
    };

    this.timer   = null;
    this.iniciar = this.iniciar.bind(this);
    this.limpar  = this.limpar.bind(this);

  }
  
  iniciar(){
    if(this.timer != null){
      clearInterval(this.timer);
      this.timer = null;
      this.setState({textoIniciar: 'INICIAR'});
    }else{
      this.timer = setInterval( () => {
      this.setState({numeroCronometro: this.state.numeroCronometro + 0.1, 
                     textoIniciar: 'PAUSAR'});}, 100);
    }
  }

  limpar(){
    if(this.timer != null){
      clearInterval(this.timer);
      this.timer = null;
    }
    this.setState({
      ultimoTempo: this.state.numeroCronometro,
      numeroCronometro: 0,
      textoIniciar: 'INICIAR'
    });
  }

  render(){
    return(
      <View style={styles.container}>
        
      <Image 
        source={require('./src/cronometro.png')}
        style={styles.cronometro}
      />

      <Text style={styles.textoCronometro}>{this.state.numeroCronometro.toFixed(1)}</Text>
      
      <View style={styles.btnArea}>
        <TouchableOpacity style={styles.btn} onPress={this.iniciar}>
          <Text style={styles.btnTexto}>{this.state.textoIniciar}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={this.limpar}>
          <Text style={styles.btnTexto}>LIMPAR</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.areaUltimo}>
        <Text style={styles.textoUltimo}>
          {this.state.ultimoTempo > 0 ? 'Último Tempo: ' + this.state.ultimoTempo.toFixed(1) + 's' : ''}
        </Text>
      </View>
        
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00aeef',
  },
  cronometro:{

  },
  textoCronometro:{
    marginTop: -160,
    color: '#FFF',
    fontSize: 65,
    fontWeight: 'bold',
  },
  btn:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    height: 40,
    margin: 17,
    borderRadius: 9,
  },
  btnTexto:{
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00aeef',
  },
  btnArea:{
    flexDirection: 'row',
    marginTop: 70, 
    height: 40,
  },
  areaUltimo:{
    marginTop: 40,
  },
  textoUltimo:{
    fontSize: 25,
    fontStyle: 'italic',
    color: '#FFF',
  }
})

export default App;