import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoItem } from './video-item';

describe('VideoItem', () => {
  let component: VideoItem;
  let fixture: ComponentFixture<VideoItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
