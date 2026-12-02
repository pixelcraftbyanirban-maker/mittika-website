type PlaybackOwner = {
  id: symbol;
  video: HTMLVideoElement;
  generation: number;
  canPlay: () => boolean;
  onPreempt: () => void;
  onPlayFailure: (error: unknown) => void;
  resume: () => void;
};

/** A single app-wide authority for cinematic video playback. */
class VideoPlaybackCoordinator {
  private owner: PlaybackOwner | null = null;
  private generation = 0;
  private listeningForVisibility = false;

  private readonly handleVisibilityChange = () => {
    const owner = this.owner;
    if (!owner) return;

    if (document.hidden) {
      owner.video.pause();
    } else if (owner.canPlay()) {
      owner.resume();
    } else {
      this.release(owner.id, owner.generation);
    }
  };

  claim(
    id: symbol,
    video: HTMLVideoElement,
    canPlay: () => boolean,
    onPreempt: () => void,
    onPlayFailure: (error: unknown) => void,
    resume: () => void
  ): number {
    if (this.owner?.id === id && this.owner.video === video) {
      this.owner = { ...this.owner, canPlay, onPreempt, onPlayFailure, resume };
      return this.owner.generation;
    }

    if (this.owner) {
      const previous = this.owner;
      this.owner = null;
      previous.video.pause();
      if (previous.id !== id) previous.onPreempt();
    }

    const generation = ++this.generation;
    this.owner = { id, video, generation, canPlay, onPreempt, onPlayFailure, resume };
    this.addVisibilityListener();
    return generation;
  }

  play(id: symbol, generation: number): void {
    const owner = this.owner;
    if (!owner || owner.id !== id || owner.generation !== generation) return;
    if (document.hidden || !owner.canPlay()) {
      owner.video.pause();
      return;
    }

    let playPromise: Promise<void> | undefined;
    try {
      playPromise = owner.video.play();
    } catch (error) {
      this.handlePlayFailure(owner, error);
      return;
    }

    playPromise?.then(() => {
      if (!this.isOwner(id, generation) || document.hidden || !owner.canPlay()) {
        owner.video.pause();
      }
    }).catch((error: unknown) => this.handlePlayFailure(owner, error));
  }

  release(id: symbol, generation?: number): void {
    if (!this.owner || this.owner.id !== id) return;
    if (generation !== undefined && this.owner.generation !== generation) return;

    const previous = this.owner;
    this.owner = null;
    ++this.generation;
    previous.video.pause();
    this.removeVisibilityListener();
  }

  private isOwner(id: symbol, generation: number): boolean {
    return this.owner?.id === id && this.owner.generation === generation;
  }

  private handlePlayFailure(owner: PlaybackOwner, error: unknown): void {
    if (this.isOwner(owner.id, owner.generation)) {
      owner.video.pause();
      owner.onPlayFailure(error);
      this.release(owner.id, owner.generation);
    } else {
      owner.video.pause();
    }
  }

  private addVisibilityListener(): void {
    if (this.listeningForVisibility || typeof document === 'undefined') return;
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.listeningForVisibility = true;
  }

  private removeVisibilityListener(): void {
    if (!this.listeningForVisibility || typeof document === 'undefined') return;
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.listeningForVisibility = false;
  }
}

export const videoPlaybackCoordinator = new VideoPlaybackCoordinator();
