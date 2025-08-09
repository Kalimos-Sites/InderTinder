import { Component, signal, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, NgForOf],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements AfterViewInit {
  protected readonly title = signal('InderTinder');

  partners = [
    {
      name: "Vikram Patel",
      age: 13,
      bloodGroup: "B",
      illness: "healthy",
      year: "high",
      rhesusFactor: "+",
      photo: "https://randomuser.me/api/portraits/men/69.jpg",
      details: "Alter: 13 Jahre, Blutgruppe B, Keine Vorerkrankungen, Hohe Lebenserwartung, Rhesus-Faktor +, Interessen: Kunst, Reisen"
    },
    {
      name: "Neha Gupta",
      age: 13,
      bloodGroup: "0",
      illness: "sick",
      year: "low",
      rhesusFactor: "-",
      photo: "https://randomuser.me/api/portraits/women/92.jpg",
      details: "Alter: 13 Jahre, Blutgruppe 0, Vorerkrankungen vorhanden, Normale Lebenserwartung, Rhesus-Faktor -, Interessen: Literatur, Wandern"
    },
    {
      name: "Sanjay Joshi",
      age: 22,
      bloodGroup: "A",
      illness: "healthy",
      year: "high",
      rhesusFactor: "+",
      photo: "https://randomuser.me/api/portraits/men/50.jpg",
      details: "Alter: 22 Jahre, Blutgruppe A, Keine Vorerkrankungen, Hohe Lebenserwartung, Rhesus-Faktor +, Interessen: Fußball, Kochen"
    },
    {
      name: "Kavita Rao",
      age: 15,
      bloodGroup: "AB",
      illness: "healthy",
      year: "high",
      rhesusFactor: "-",
      photo: "https://randomuser.me/api/portraits/women/88.jpg",
      details: "Alter: 15 Jahre, Blutgruppe AB, Keine Vorerkrankungen, Hohe Lebenserwartung, Rhesus-Faktor -, Interessen: Mode, Musik"
    },
    {
      name: "Rahul Desai",
      age: 13,
      bloodGroup: "B",
      illness: "sick",
      year: "high",
      rhesusFactor: "+",
      photo: "https://randomuser.me/api/portraits/men/45.jpg",
      details: "Alter: 13 Jahre, Blutgruppe B, Vorerkrankungen vorhanden, Hohe Lebenserwartung, Rhesus-Faktor +, Interessen: Golf, Reisen"
    },
    {
      name: "Parvati Patil",
      age: 14,
      bloodGroup: "0",
      illness: "healthy",
      year: "high",
      rhesusFactor: "-",
      photo: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.QrjCbDMMPPqZjpwf4hNqlAHaE7%3Fpid%3DApi&f=1&ipt=937c0ac05ccf7d72f4c4fe3adc9a5ae671fb6728cc39bce41aef580395d0f2b6&ipo=images",
      details: "Alter: 14 Jahre, Blutgruppe 0, Keine Vorerkrankungen, Hohe Lebenserwartung, Rhesus-Faktor -, Interessen: Schauspielern, die drei verbotenen Flüche"
    }
  ];

  @ViewChild('results') resultsEl!: ElementRef<HTMLElement>;
  @ViewChild('criteriaForm') form!: ElementRef<HTMLFormElement>;

  ngAfterViewInit() {
    this.form.nativeElement.addEventListener('change', () => this.filterPartners());
    this.renderResults(this.partners);
  }

  renderResults(filteredPartners: any[]) {
    const resultsEl = this.resultsEl.nativeElement;
    resultsEl.innerHTML = '';
    if (filteredPartners.length === 0) {
      resultsEl.innerHTML = '<p>Keine passenden Partner gefunden.</p>';
      return;
    }

    filteredPartners.forEach(p => {
      const profileEl = document.createElement('article');
      profileEl.className = 'profile';

      profileEl.innerHTML = `
        <div class="profile-header">
          <img src="${p.photo}" alt="${p.name}" />
          <h3>${p.name}</h3>
        </div>
        <div class="profile-details">${p.details}</div>
      `;

      profileEl.querySelector('.profile-header')!.addEventListener('click', () => {
        profileEl.classList.toggle('expanded');
      });

      resultsEl.appendChild(profileEl);
    });
  }

  filterPartners() {
    const formEl = this.form.nativeElement;

    const checkedAges = Array.from(formEl.querySelectorAll('input[name="age"]:checked')).map(i => (i as HTMLInputElement).value);

    const checkedIllnesses = Array.from(formEl.querySelectorAll('input[name="illness"]:checked')).map(i => (i as HTMLInputElement).value);

    const checkedYears = Array.from(formEl.querySelectorAll('input[name="year"]:checked')).map(i => (i as HTMLInputElement).value);

    const selectedBloodGroup = (formEl.querySelector('select[name="bloodGroup"]') as HTMLSelectElement).value;

    const selectedRhesusFactor = (formEl.querySelector('select[name="rhesusFactor"]') as HTMLSelectElement).value;

    let filtered = this.partners;

    if (checkedAges.length > 0) {
      filtered = filtered.filter(p => {
        return checkedAges.some(ageOption => {
          if (ageOption === "max14") return p.age <= 14;
          return true;
        });
      });
    }
    // Filter
    if (checkedIllnesses.length > 0) {
      filtered = filtered.filter(p => checkedIllnesses.includes(p.illness));
    }
    if (checkedYears.length > 0) {
      filtered = filtered.filter(p => checkedYears.includes(p.year));
    }
    if (selectedBloodGroup) {
      filtered = filtered.filter(p => p.bloodGroup === selectedBloodGroup);
    }

    if (selectedRhesusFactor) {
      filtered = filtered.filter(p => p.rhesusFactor === selectedRhesusFactor);
    }

    this.renderResults(filtered);
  }
}
