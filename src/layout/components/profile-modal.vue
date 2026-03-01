<!-- 用户信息弹窗 -->
<template>
  <ele-modal
    :width="740"
    title="个人信息"
    :append-to-body="true"
    v-model="visible"
    @open="handleOpen"
  >
    <div class="user-wrapper">
      <div class="user-side">
        <div class="info-user">
          <div class="info-user-avatar" @click="openCropper">
            <el-avatar :size="100" :src="loginUser.avatar" />
            <el-icon class="info-user-avatar-icon">
              <CloudUploadOutlined style="stroke-width: 3" />
            </el-icon>
          </div>
          <ele-text size="xl" style="margin-top: 6px">
            {{ loginUser.nickname }}
          </ele-text>
          <ele-text type="placeholder">
            {{ loginUser.introduction || '这家伙很懒，什么都不说~' }}
          </ele-text>
        </div>
        <el-divider border-style="dashed" style="margin: 18px 0" />
        <div class="info-list">
          <div class="info-item">
            <el-icon>
              <UserOutlined />
            </el-icon>
            <div class="info-item-text">
              <span>登录账号:</span>
              <span>{{ loginUser.username }}</span>
            </div>
          </div>
          <div class="info-item">
            <el-icon>
              <CityOutlined />
            </el-icon>
            <div class="info-item-text">
              <span>所属部门:</span>
              <span>{{ loginUser.organizationName }}</span>
            </div>
          </div>
          <div class="info-item">
            <el-icon>
              <MobileOutlined />
            </el-icon>
            <div class="info-item-text">
              <span>手机号码:</span>
              <span>{{ loginUser.phone }}</span>
            </div>
          </div>
          <div class="info-item">
            <el-icon>
              <MailOutlined />
            </el-icon>
            <div class="info-item-text">
              <span>邮箱账号:</span>
              <span>{{ loginUser.email }}</span>
            </div>
          </div>
          <div class="info-item">
            <el-icon>
              <IdcardOutlined />
            </el-icon>
            <div class="info-item-text">
              <span>所属角色:</span>
              <span style="display: inline-block; vertical-align: 1px">
                <el-tag
                  v-for="item in loginUser.roles"
                  :key="item.roleId"
                  size="small"
                  :disable-transitions="true"
                >
                  {{ item.roleName }}
                </el-tag>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="user-body">
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="100px"
          @submit.prevent=""
        >
          <el-form-item label="用户名" prop="nickname">
            <el-input
              clearable
              :maxlength="20"
              v-model="form.nickname"
              placeholder="请输入用户名"
            />
          </el-form-item>
          <el-form-item label="手机号码" prop="phone">
            <el-input
              clearable
              :maxlength="20"
              v-model="form.phone"
              placeholder="请输入手机号码"
            />
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input
              clearable
              :maxlength="100"
              v-model="form.email"
              placeholder="请输入邮箱"
            />
          </el-form-item>
          <el-form-item label="性别" prop="sex">
            <dict-data code="sex" type="radio" v-model="form.sex" />
          </el-form-item>
          <el-form-item label="出生日期">
            <el-date-picker
              v-model="form.birthday"
              value-format="YYYY-MM-DD"
              placeholder="请选择出生日期"
              class="ele-fluid"
            />
          </el-form-item>
          <el-form-item label="个人简介">
            <el-input
              type="textarea"
              :rows="3"
              :maxlength="200"
              v-model="form.introduction"
              placeholder="请输入个人简介"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="loading" @click="save">
              {{ loading ? '保存中..' : '保存更改' }}
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <!-- 头像裁剪弹窗 -->
    <ele-cropper-modal
      v-model="showCropper"
      :src="loginUser.avatar"
      :options="{
        aspectRatio: 1,
        autoCropArea: 1,
        viewMode: 1,
        dragMode: 'move'
      }"
      :modal-props="{ destroyOnClose: true }"
      @done="handleCrop"
    />
  </ele-modal>
</template>

<script setup>
  import { ref, computed, reactive, nextTick } from 'vue';
  import { EleMessage, phoneReg, emailReg } from 'ele-admin-plus/es';
  import {
    CloudUploadOutlined,
    UserOutlined,
    CityOutlined,
    MobileOutlined,
    MailOutlined,
    IdcardOutlined
  } from '@/components/icons';
  import { useUserStore } from '@/store/modules/user';
  import { useFormData } from '@/utils/use-form-data';
  import { updateUserInfo } from '@/api/layout';

  /** 弹窗是否打开 */
  const visible = defineModel({ type: Boolean });

  const userStore = useUserStore();

  /** 登录用户信息 */
  const loginUser = computed(() => userStore.info ?? {});

  /* 更新登录用户信息 */
  const updateLoginUser = (data) => {
    userStore.setInfo({ ...loginUser.value, ...data });
  };

  /** 是否显示裁剪弹窗 */
  const showCropper = ref(false);

  /** 打开图片裁剪 */
  const openCropper = () => {
    showCropper.value = true;
  };

  /** 头像裁剪完成回调 */
  const handleCrop = (result) => {
    const loading = EleMessage.loading({
      message: '请求中..',
      plain: true
    });
    updateUserInfo({ avatar: result })
      .then((data) => {
        loading.close();
        showCropper.value = false;
        EleMessage.success('修改成功');
        updateLoginUser(data);
      })
      .catch((e) => {
        loading.close();
        EleMessage.error(e.message);
      });
  };

  /** 提交loading */
  const loading = ref(false);

  /** 表单实例 */
  const formRef = ref(null);

  /** 表单数据 */
  const [form, resetFields, assignFields] = useFormData({
    nickname: '',
    phone: '',
    email: '',
    sex: '1',
    birthday: '',
    introduction: ''
  });

  /** 表单验证规则 */
  const rules = reactive({
    nickname: [
      {
        required: true,
        message: '请输入用户名',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sex: [
      {
        required: true,
        message: '请选择性别',
        type: 'string',
        trigger: 'change'
      }
    ],
    email: [
      {
        pattern: emailReg,
        message: '邮箱格式不正确',
        type: 'string',
        trigger: 'blur'
      }
    ],
    phone: [
      {
        required: true,
        message: '请输入手机号',
        type: 'string',
        trigger: 'blur'
      },
      {
        pattern: phoneReg,
        message: '手机号格式不正确',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });

  /** 保存更改 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      updateUserInfo(form)
        .then((data) => {
          loading.value = false;
          EleMessage.success('修改成功');
          updateLoginUser(data);
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error(e.message);
        });
    });
  };

  /** 弹窗打开事件 */
  const handleOpen = () => {
    resetFields();
    assignFields(loginUser.value);
    nextTick(() => {
      nextTick(() => {
        formRef.value?.clearValidate?.();
      });
    });
  };
</script>

<style lang="scss" scoped>
  .user-wrapper {
    display: flex;
    padding: 0 16px;
    box-sizing: border-box;

    .user-side {
      width: 280px;
      padding: 12px 28px 0 0;
      box-sizing: border-box;
      border-right: 1px solid var(--el-border-color-light);
      flex-shrink: 0;
    }

    .user-body {
      flex: 1;
    }
  }

  .info-user {
    box-sizing: border-box;
    text-align: center;

    .info-user-avatar {
      display: inline-block;
      position: relative;
      cursor: pointer;
      line-height: 0;

      .info-user-avatar-icon {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #fff;
        font-size: 30px;
        display: none;
        z-index: 2;
      }

      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background-color: transparent;
        transition: background-color 0.3s;
      }

      &:hover {
        .info-user-avatar-icon {
          display: block;
        }

        &::after {
          background-color: rgba(0, 0, 0, 0.4);
        }
      }
    }
  }

  .info-list .info-item {
    display: flex;
    align-items: center;

    & > .el-icon {
      font-size: 16px;
      transform: translateY(-1px);
    }

    .info-item-text {
      flex: 1;
      padding-left: 8px;
      box-sizing: border-box;

      & > span + span {
        margin-left: 8px;
      }
    }

    & + .info-item {
      margin-top: 8px;
    }
  }
</style>
