import { Component, OnInit } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonRow, IonGrid, IonCol, 
  IonButton, IonIcon, IonLabel, IonFab, IonFabButton, 
  AlertController 
} from '@ionic/angular/standalone';
import { createOutline, trashOutline, add } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Auth } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonFabButton, IonFab, IonList, IonGrid, IonRow, IonCol, 
    IonLabel, IonItem, IonIcon, IonButton, IonHeader, 
    IonToolbar, IonTitle, IonContent
  ]
})
export class HomePage implements OnInit {
  users: any[] = [];

  constructor(
    private authService: Auth, 
    private alertCtrl: AlertController
  ) {
    addIcons({
      'create-outline': createOutline,
      'trash-outline': trashOutline,
      'add': add
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.authService.getUsers().subscribe({
      next: (res: any) => {
        if (res.intResponse === '200') {
          this.users = res.Response || [];
        } else {
          console.error('Error loading users:', res);
        }
      },
      error: (error) => {
        console.error('Request error:', error);
        this.showAlert('Error', 'Could not load users');
      }
    });
  }

  addUser() {
    console.log('Add new student');
    this.showNewUserForm('New Student', '', 'Enter the new student data');
  }

  editUser(user: any) {
    console.log('Edit student:', user);
    this.showEditUserForm('Update Student', '', `Update data for ${user.name}`, user);
  }

  deleteUser(user: any) {
    console.log('Delete student:', user);
    this.showDeleteConfirmation('Confirm Deletion', '', 
      `Are you sure you want to delete ${user.name} ${user.surname}?`, user);
  }

  // ========== ALERT FUNCTIONS ==========

  async showNewUserForm(title: string, subtitle: string, message: string) {
    const alert = await this.alertCtrl.create({
      header: title,
      subHeader: subtitle,
      message: message,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Save',
          handler: (data) => {
            if (this.validateStudentData(data)) {
              const newStudent = {
                name: data[0]?.trim(),
                surname: data[1]?.trim(),
                genre: data[2]?.trim(),
                studentId: data[3]?.trim()
              };
              
              this.authService.newUser(newStudent).subscribe({
                next: (res: any) => {
                  if (res.intResponse === '200') {
                    this.showSuccessAlert('Student Created', 'Student has been created successfully');
                    
                    this.ngOnInit();
                  } else {
                    this.showAlert('Error', res.Message || 'Error creating student');
                  }
                },
                error: (error) => {
                  console.error('Error creating student:', error);
                  this.showAlert('Error', 'Could not create student');
                }
              });
            }
          }
        }
      ],
      inputs: [
        {
          placeholder: 'Name',
          attributes: { maxlength: 50 },
          value: ''
        },
        {
          placeholder: 'Last Name',
          attributes: { maxlength: 50 },
          value: ''
        },
        {
          placeholder: 'Gender (Male/Female/Other)',
          attributes: { maxlength: 20 },
          value: ''
        },
        {
          placeholder: 'Student ID',
          attributes: { maxlength: 20 },
          value: ''
        }
      ]
    });
    
    await alert.present();
  }

  async showEditUserForm(title: string, subtitle: string, message: string, student: any) {
    const alert = await this.alertCtrl.create({
      header: title,
      subHeader: subtitle,
      message: message,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Update',
          handler: (data) => {
            const updatedData = {
              id: student.id,
              name: data[0]?.trim() || student.name,
              surname: data[1]?.trim() || student.surname,
              genre: data[2]?.trim() || student.genre,
              studentId: data[3]?.trim() || student.studentId
            };

            this.authService.putUser(updatedData).subscribe({
              next: (res: any) => {
                if (res.intResponse === '200') {
                  this.showSuccessAlert('Student Updated', 'Student has been updated successfully');
                  
                  const index = this.users.findIndex(u => u.id === student.id);
                  if (index !== -1) {
                    this.users[index] = { ...this.users[index], ...updatedData };
                    this.users = [...this.users];
                  }
                  setTimeout(() => {
                    this.loadUsers();
                  }, 500);
                  
                } else {
                  this.showAlert('Error', res.Message || 'Error updating student');
                }
              },
              error: (error) => {
                console.error('Error updating student:', error);
                this.showAlert('Error', 'Could not update student');
              }
            });
          }
        }
      ],
      inputs: [
        {
          placeholder: student.name,
          value: student.name,
          attributes: { maxlength: 50 }
        },
        {
          placeholder: student.surname,
          value: student.surname,
          attributes: { maxlength: 50 }
        },
        {
          placeholder: student.genre,
          value: student.genre,
          attributes: { maxlength: 20 }
        },
        {
          placeholder: student.studentId,
          value: student.studentId,
          attributes: { maxlength: 20 }
        }
      ]
    });
    
    await alert.present();
  }

  async showDeleteConfirmation(title: string, subtitle: string, message: string, student: any) {
    const alert = await this.alertCtrl.create({
      header: title,
      subHeader: subtitle,
      message: message,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.authService.delUser(student.id).subscribe({
              next: (res: any) => {
                if (res.intResponse === '200') {
                  this.showSuccessAlert('Student Deleted', 'Student has been deleted successfully');
                  
                  const index = this.users.findIndex(u => u.id === student.id);
                  if (index !== -1) {
                    this.users.splice(index, 1);
                    this.users = [...this.users];
                  }
                  setTimeout(() => {
                    this.loadUsers();
                  }, 500);
                  
                } else {
                  this.showAlert('Error', res.Message || 'Error deleting student');
                }
              },
              error: (error) => {
                console.error('Error deleting student:', error);
                this.showAlert('Error', 'Could not delete student');
              }
            });
          }
        }
      ]
    });
    
    await alert.present();
  }

  // ========== HELPER FUNCTIONS ==========

  private validateStudentData(data: any[]): boolean {
    if (!data[0] || !data[1] || !data[3]) {
      this.showAlert('Validation', 'Name, Last Name and Student ID are required');
      return false;
    }
    
    if (data[3].length < 3) {
      this.showAlert('Validation', 'Student ID must be at least 3 characters');
      return false;
    }
    
    return true;
  }

  private async showAlert(title: string, message: string) {
    const alert = await this.alertCtrl.create({
      header: title,
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showSuccessAlert(title: string, message: string) {
    const alert = await this.alertCtrl.create({
      header: title,
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showUserCreatedAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Student Created',
      message: 'The student has been created successfully.',
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showUserUpdatedAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Student Updated',
      message: 'The student has been updated successfully.',
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showUserDeletedAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Student Deleted',
      message: 'The student has been deleted successfully.',
      buttons: ['OK']
    });
    await alert.present();
  }
}