import Phaser from 'phaser';

type Enemy = Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
type Bullet = Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
type XPGem = Phaser.Types.Physics.Arcade.ImageWithDynamicBody;

export class MainScene extends Phaser.Scene {
  player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  pointer!: Phaser.Input.Pointer;

  bullets!: Phaser.Physics.Arcade.Group;
  enemies!: Phaser.Physics.Arcade.Group;
  xpGems!: Phaser.Physics.Arcade.Group;

  lastShot = 0;
  fireRate = 160;

  xp = 0;
  level = 1;
  xpToNext = 60;

  lastSpawn = 0;
  spawnInterval = 900;

  isGameOver = false;

  constructor() {
    super('MainScene');
  }

  preload() {
    const g = this.add.graphics();

    g.fillStyle(0x22c55e, 1);
    g.fillCircle(18, 18, 18);
    g.generateTexture('player', 36, 36);
    g.clear();

    g.fillStyle(0xef4444, 1);
    g.fillCircle(16, 16, 16);
    g.generateTexture('enemy', 32, 32);
    g.clear();

    g.fillStyle(0xfacc15, 1);
    g.fillCircle(4, 4, 4);
    g.generateTexture('bullet', 8, 8);
    g.clear();

    g.fillStyle(0x60a5fa, 1);
    g.fillCircle(6, 6, 6);
    g.generateTexture('xp', 12, 12);
    g.clear();
  }

  create() {
    const { width, height } = this.scale;

    this.player = this.physics.add
      .sprite(width / 2, height / 2, 'player')
      .setCircle(18)
      .setOffset(0, 0);
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.pointer = this.input.activePointer;

    this.bullets = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 256,
      runChildUpdate: true,
    });

    this.enemies = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Sprite,
      maxSize: 128,
      runChildUpdate: true,
    });

    this.xpGems = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 256,
      runChildUpdate: true,
    });

    this.physics.add.overlap(
      this.bullets,
      this.enemies,
      this.handleBulletHitEnemy,
      undefined,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.handlePlayerHit,
      undefined,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.xpGems,
      this.handlePlayerPickupXP,
      undefined,
      this
    );

    this.add.rectangle(width / 2, height / 2, width, height, 0x020617, 0.85).setDepth(-2);
    this.add
      .text(16, 12, 'EZZI WEB ARENA', { fontSize: '12px', color: '#a5b4fc' })
      .setDepth(10)
      .setScrollFactor(0);

    this.updateHud();
  }

  update(time: number, _delta: number) {
    if (this.isGameOver) return;

    this.handleMovement();
    this.handleShooting(time);

    if (time > this.lastSpawn + this.spawnInterval) {
      this.spawnEnemy();
      this.lastSpawn = time;
    }

    this.xpGems.children.iterate((obj) => {
      const gem = obj as XPGem;
      const dist = Phaser.Math.Distance.Between(gem.x, gem.y, this.player.x, this.player.y);
      if (dist < 180) {
        const v = new Phaser.Math.Vector2(this.player.x - gem.x, this.player.y - gem.y)
          .normalize()
          .scale(140);
        gem.setVelocity(v.x, v.y);
      } else {
        gem.setVelocity(0, 0);
      }
      return true;
    });
  }

  handleMovement() {
    const speed = 230;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left?.isDown || this.input.keyboard?.addKey('A').isDown) vx -= 1;
    if (this.cursors.right?.isDown || this.input.keyboard?.addKey('D').isDown) vx += 1;
    if (this.cursors.up?.isDown || this.input.keyboard?.addKey('W').isDown) vy -= 1;
    if (this.cursors.down?.isDown || this.input.keyboard?.addKey('S').isDown) vy += 1;

    const v = new Phaser.Math.Vector2(vx, vy).normalize().scale(speed);
    this.player.setVelocity(v.x, v.y);

    const worldPointer = this.input.activePointer.positionToCamera(this.cameras.main) as Phaser.Math.Vector2;
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, worldPointer.x, worldPointer.y);
    this.player.setRotation(angle + Math.PI / 2);
  }

  handleShooting(time: number) {
    if (!this.input.activePointer.isDown) return;
    if (time < this.lastShot + this.fireRate) return;

    const bullet = this.bullets.get(this.player.x, this.player.y, 'bullet') as Bullet;
    if (!bullet) return;

    bullet.setActive(true).setVisible(true);

    const pointer = this.input.activePointer.positionToCamera(this.cameras.main) as Phaser.Math.Vector2;
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, pointer.x, pointer.y);
    const speed = 520;

    bullet.setRotation(angle + Math.PI / 2);
    bullet.body.reset(this.player.x, this.player.y);
    bullet.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);

    this.time.delayedCall(800, () => {
      if (bullet.active) bullet.destroy();
    });

    this.lastShot = time;
  }

  spawnEnemy() {
    const { width, height } = this.scale;
    const edge = Phaser.Math.Between(0, 3);
    let x = 0;
    let y = 0;

    switch (edge) {
      case 0:
        x = Phaser.Math.Between(0, width);
        y = -20;
        break;
      case 1:
        x = Phaser.Math.Between(0, width);
        y = height + 20;
        break;
      case 2:
        x = -20;
        y = Phaser.Math.Between(0, height);
        break;
      case 3:
        x = width + 20;
        y = Phaser.Math.Between(0, height);
        break;
    }

    const enemy = this.enemies.get(x, y, 'enemy') as Enemy;
    if (!enemy) return;
    enemy.setActive(true).setVisible(true);
    enemy.setCircle(16);
    const hp = 2 + this.level;
    enemy.setData('hp', hp);

    const speed = 80 + this.level * 3;
    const dir = new Phaser.Math.Vector2(this.player.x - x, this.player.y - y).normalize().scale(speed);
    enemy.setVelocity(dir.x, dir.y);
  }

  handleBulletHitEnemy(bulletObj: Phaser.GameObjects.GameObject, enemyObj: Phaser.GameObjects.GameObject) {
    const bullet = bulletObj as Bullet;
    const enemy = enemyObj as Enemy;

    const hp = (enemy.getData('hp') as number) ?? 1;
    const newHp = hp - 1;
    enemy.setData('hp', newHp);

    bullet.destroy();

    if (newHp <= 0) {
      this.spawnXP(enemy.x, enemy.y);
      enemy.destroy();
      this.cameras.main.flash(80, 34, 197, 94, false);
      this.gainXP(6);
    }
  }

  handlePlayerHit(_playerObj: Phaser.GameObjects.GameObject, enemyObj: Phaser.GameObjects.GameObject) {
    if (this.isGameOver) return;
    const enemy = enemyObj as Enemy;
    enemy.destroy();
    this.cameras.main.shake(200, 0.02);
    this.endRun();
  }

  spawnXP(x: number, y: number) {
    const gem = this.xpGems.get(x, y, 'xp') as XPGem;
    if (!gem) return;
    gem.setActive(true).setVisible(true);
    gem.setCircle(6);
  }

  handlePlayerPickupXP(_playerObj: Phaser.GameObjects.GameObject, gemObj: Phaser.GameObjects.GameObject) {
    const gem = gemObj as XPGem;
    gem.destroy();
    this.gainXP(10);
  }

  gainXP(amount: number) {
    this.xp += amount;
    if (this.xp >= this.xpToNext) {
      this.xp -= this.xpToNext;
      this.level++;
      this.xpToNext = Math.floor(this.xpToNext * 1.4);
      this.showLevelUpToast();
      this.fireRate = Math.max(90, this.fireRate - 8);
      this.spawnInterval = Math.max(400, this.spawnInterval - 15);
    }
    this.updateHud();
  }

  updateHud() {
    const text = `LVL ${this.level} • XP ${this.xp}/${this.xpToNext}`;
    let hud = this.children.getByName('hudText') as Phaser.GameObjects.Text;
    if (!hud) {
      hud = this.add.text(16, 32, text, {
        fontSize: '11px',
        color: '#cbd5f5',
      });
      hud.setName('hudText').setScrollFactor(0).setDepth(10);
    } else {
      hud.setText(text);
    }
  }

  showLevelUpToast() {
    const txt = this.add
      .text(this.player.x, this.player.y - 40, `LEVEL UP (${this.level})`, {
        fontSize: '14px',
        color: '#22c55e',
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: txt,
      y: txt.y - 30,
      alpha: 0,
      duration: 900,
      onComplete: () => txt.destroy(),
    });
  }

  endRun() {
    this.isGameOver = true;
    const finalScore = this.level * 100 + this.xp;

    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    const bg = this.add
      .rectangle(centerX, centerY, 260, 130, 0x020617, 0.92)
      .setStrokeStyle(1, 0x4b5563)
      .setDepth(20);
    const title = this.add
      .text(centerX, centerY - 26, 'Run Over', {
        fontSize: '16px',
        color: '#e5e7eb',
      })
      .setOrigin(0.5)
      .setDepth(21);
    const scoreTxt = this.add
      .text(centerX, centerY + 4, `Score: ${finalScore}`, {
        fontSize: '13px',
        color: '#22c55e',
      })
      .setOrigin(0.5)
      .setDepth(21);

    const restartTxt = this.add
      .text(centerX, centerY + 34, 'Click to restart', {
        fontSize: '11px',
        color: '#9ca3af',
      })
      .setOrigin(0.5)
      .setDepth(21);

    this.cameras.main.fade(300, 0, 0, 0, false);

    this.game.events.emit('run-finished', finalScore);

    this.input.once('pointerdown', () => {
      bg.destroy();
      title.destroy();
      scoreTxt.destroy();
      restartTxt.destroy();
      this.scene.restart();
      this.isGameOver = false;
      this.xp = 0;
      this.level = 1;
      this.xpToNext = 60;
      this.fireRate = 160;
      this.spawnInterval = 900;
    });
  }
}
