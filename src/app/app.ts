import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  // 1. Variables del Formulario alineadas con el Modelo de la API
  nombreCliente: string = '';
  telefono: string = '';
  tema: string = '';
  cantidad: number = 1;
  figuraSolicitada: string = '';
  fechaEntrega: string = '';

  // 2. Variables de control
  listPedidos: any[] = [];
  private urlAPI = 'http://localhost:3000/api/pedidos';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.obtenerPedidos();
  }

  // 3. Función para Listar Pedidos (GET)
  obtenerPedidos() {
    this.http.get(this.urlAPI).subscribe({
      next: (data: any) => {
        this.listPedidos = data;
      },
      error: (error) => {
        console.error('Error al obtener pedidos:', error);
      }
    });
  }

  // 4. Función para Guardar Pedidos (POST)
  // 4. Función para Guardar Pedidos (POST) - ¡Solución Definitiva al Retraso!
  guardarPedido() {
    if (!this.nombreCliente || !this.telefono || !this.tema || !this.figuraSolicitada || !this.fechaEntrega) {
      alert('Por favor, rellena todos los campos antes de guardar');
      return;
    }

    // Creamos el objeto con los datos que tú escribiste
    const pedidoData = {
      nombreCliente: this.nombreCliente,
      telefono: this.telefono,
      tema: this.tema,
      cantidad: this.cantidad,
      figuraSolicitada: this.figuraSolicitada,
      fechaEntrega: this.fechaEntrega
    };

    this.http.post(this.urlAPI, pedidoData).subscribe({
      next: (respuesta: any) => {
        alert('¡Pedido guardado con éxito!');
        
        // 🚀 EL TRUCO INVENCIBlE: Metemos los datos del formulario directo a la tabla
        this.listPedidos.push(pedidoData);

        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al guardar el pedido:', error);
        alert('Hubo un error al guardar en la base de datos.');
      }
    });
  }

  // 5. Función para Eliminar un Pedido (DELETE)
  eliminarPedido(id: string) {
    this.http.delete(`${this.urlAPI}/${id}`).subscribe({
      next: () => {
        alert('Pedido eliminado con éxito');
        this.obtenerPedidos(); // Refresca la tabla automáticamente
      },
      error: (error) => {
        console.error('Error al eliminar el pedido:', error);
      }
    });
  }

  // Función auxiliar para limpiar las cajas después de guardar
  limpiarFormulario() {
    this.nombreCliente = '';
    this.telefono = '';
    this.tema = '';
    this.cantidad = 1;
    this.figuraSolicitada = '';
    this.fechaEntrega = '';
  }
}