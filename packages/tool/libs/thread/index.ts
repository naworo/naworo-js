const thread = {
  /**
   * 延迟指定时间，不阻塞 JavaScript 主线程
   */
  sleep(time: number): Promise<void> {
    return new Promise(resolve => {
      setTimeout(resolve, Math.max(0, time));
    });
  }
};

export default thread;