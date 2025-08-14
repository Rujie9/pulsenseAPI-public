# Configuración de Row Level Security (RLS) para Supabase

## Políticas RLS necesarias para las tablas

### 1. Tabla `app_user`

```sql
-- Habilitar RLS
ALTER TABLE app_user ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios puedan ver su propio perfil
CREATE POLICY "Users can view own profile" ON app_user
    FOR SELECT USING (auth.uid()::text = auth_user_id);

-- Política para que los usuarios puedan actualizar su propio perfil
CREATE POLICY "Users can update own profile" ON app_user
    FOR UPDATE USING (auth.uid()::text = auth_user_id);

-- Política para permitir insertar nuevos usuarios (durante el registro)
CREATE POLICY "Enable insert for authenticated users" ON app_user
    FOR INSERT WITH CHECK (auth.uid()::text = auth_user_id);

-- Política para que los usuarios puedan eliminar su propio perfil
CREATE POLICY "Users can delete own profile" ON app_user
    FOR DELETE USING (auth.uid()::text = auth_user_id);
```

### 2. Tabla `user_target`

```sql
-- Habilitar RLS
ALTER TABLE user_target ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios puedan ver sus propios objetivos
CREATE POLICY "Users can view own targets" ON user_target
    FOR SELECT USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Política para que los usuarios puedan insertar sus propios objetivos
CREATE POLICY "Users can insert own targets" ON user_target
    FOR INSERT WITH CHECK (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Política para que los usuarios puedan actualizar sus propios objetivos
CREATE POLICY "Users can update own targets" ON user_target
    FOR UPDATE USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Política para que los usuarios puedan eliminar sus propios objetivos
CREATE POLICY "Users can delete own targets" ON user_target
    FOR DELETE USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );
```

### 3. Aplicar políticas similares a otras tablas

Para las demás tablas que estén relacionadas con usuarios, aplica políticas similares:

```sql
-- Ejemplo para tabla routine
ALTER TABLE routine ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own routines" ON routine
    FOR ALL USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Ejemplo para tabla cardio
ALTER TABLE cardio ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own cardio" ON cardio
    FOR ALL USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Ejemplo para tabla gym_session
ALTER TABLE gym_session ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own gym sessions" ON gym_session
    FOR ALL USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Ejemplo para tabla exercise_session
ALTER TABLE exercise_session ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own exercise sessions" ON exercise_session
    FOR ALL USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );

-- Ejemplo para tabla exercise_set
ALTER TABLE exercise_set ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own exercise sets" ON exercise_set
    FOR ALL USING (
        session_id IN (
            SELECT session_id FROM exercise_session es
            JOIN gym_session gs ON es.gym_session_id = gs.session_id
            WHERE gs.user_id IN (
                SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
            )
        )
    );

-- Ejemplo para tabla nutrition_goal
ALTER TABLE nutrition_goal ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own nutrition goals" ON nutrition_goal
    FOR ALL USING (
        user_id IN (
            SELECT user_id FROM app_user WHERE auth_user_id = auth.uid()::text
        )
    );
```

## Funciones auxiliares para RLS

Puedes crear funciones para simplificar las políticas:

```sql
-- Función para obtener el user_id del usuario autenticado
CREATE OR REPLACE FUNCTION auth.current_app_user_id()
RETURNS UUID AS $$
BEGIN
    RETURN (
        SELECT user_id FROM app_user 
        WHERE auth_user_id = auth.uid()::text
        LIMIT 1
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para verificar si el usuario actual es propietario
CREATE OR REPLACE FUNCTION auth.is_owner(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN user_id = auth.current_app_user_id();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

Con estas funciones, las políticas se simplifican:

```sql
-- Política simplificada usando la función auxiliar
CREATE POLICY "Users can manage own data" ON user_target
    FOR ALL USING (auth.is_owner(user_id));
```

## Verificación de las políticas

Para verificar que las políticas funcionan correctamente:

```sql
-- Verificar que RLS está habilitado
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' AND rowsecurity = true;

-- Ver todas las políticas
SELECT schemaname, tablename, policyname, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public';
```

## Notas importantes

1. **Asegúrate de que todas las tablas tengan un campo que vincule al usuario** (como `user_id` o `auth_user_id`).

2. **Las políticas se evalúan para cada fila**, así que mantén las consultas eficientes.

3. **Prueba las políticas exhaustivamente** con diferentes usuarios para asegurar que funcionen correctamente.

4. **Para tablas de referencia** (como `exercise` que no pertenece a un usuario específico), puedes permitir solo lectura:

```sql
ALTER TABLE exercise ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can read exercises" ON exercise
    FOR SELECT TO authenticated USING (true);
```

5. **Considera usar roles personalizados** si necesitas diferentes niveles de acceso (admin, user, etc.).
